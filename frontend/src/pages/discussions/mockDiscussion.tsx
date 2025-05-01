import { useState } from 'react';
import { faker } from '@faker-js/faker';
import { formatDistanceToNow } from 'date-fns';


// Generate fake data for mock frontend application
interface Message {
  messageId: string;
  discussionId: string;
  parentMessageId?: string;
  authorId: string;
  content: string;
  createdAt: Date;
}

interface Discussion {
  _id: string;
  title: string;
  content?: string;
  event_id: string;
  organizer_id: string;
  created_at: Date;
  is_locked: boolean;
}

const generateFakeData = () => {
  const discussions: Discussion[] = Array.from({ length: 5 }).map(() => {
    const id = faker.database.mongodbObjectId();
    return {
      _id: id,
      title: faker.lorem.sentence(5),
      content: faker.lorem.sentences(2),
      event_id: faker.database.mongodbObjectId(),
      organizer_id: faker.database.mongodbObjectId(),
      created_at: faker.date.recent({ days: 10 }),
      is_locked: faker.datatype.boolean(),
    };
  });

  const messages: Message[] = [];

  discussions.forEach((discussion) => {
    const threadCount = faker.number.int({ min: 2, max: 4 });

    for (let i = 0; i < threadCount; i++) {
      const msgId = faker.string.uuid();
      messages.push({
        messageId: msgId,
        discussionId: discussion._id,
        content: faker.lorem.sentences(2),
        authorId: faker.person.fullName(),
        createdAt: faker.date.recent({ days: 5 }),
      });

      // Add 1-2 replies
      const replyCount = faker.number.int({ min: 0, max: 2 });
      for (let j = 0; j < replyCount; j++) {
        messages.push({
          messageId: faker.string.uuid(),
          discussionId: discussion._id,
          parentMessageId: msgId,
          content: faker.lorem.sentence(),
          authorId: faker.person.fullName(),
          createdAt: faker.date.recent({ days: 3 }),
        });
      }
    }
  });

  return { discussions, messages };
};

const { discussions, messages } = generateFakeData();

const MockDiscussion = () => {
  const [showInput, setShowInput] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  // Set state for selected discussion
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string>(
    discussions[0]?._id ?? ''
  );

  // From the selected discussion, get the messages that belong to it
  const selectedDiscussion = discussions.find(
    (d) => d._id === selectedDiscussionId
  );
  
  const rootMessages = messages.filter(
    (msg) => msg.discussionId === selectedDiscussionId && !msg.parentMessageId
  );

  const repliesTo = (msgId: string) =>
    messages.filter((m) => m.parentMessageId === msgId);


  return (
    <div className="flex h-screen bg-[#e9f8fc] font-sans">
      {/* Sidebar */}
      <div className="w-1/4 p-4 border-r overflow-y-auto bg-white">
        <h2 className="text-xl font-semibold mb-4 text-[#00a0c6]">
          Discussions
        </h2>
        {discussions.map((d) => (
          <div
            key={d._id}
            onClick={() => setSelectedDiscussionId(d._id)}
            className={`cursor-pointer border p-3 rounded mb-2 ${
              selectedDiscussionId === d._id
                ? 'bg-[#d0f0ff]'
                : 'hover:bg-[#f0faff]'
            }`}
          >
            <p className="font-medium">{d.title}</p>
            <p className="text-xs text-gray-600">
              {formatDistanceToNow(d.created_at, { addSuffix: true })}
            </p>
          </div>
        ))}
      </div>

      {/* Thread */}
      <div className="w-3/4 p-6 overflow-y-auto pb-20 scroll-smooth">
        {selectedDiscussion ? (
          <>
            <h1 className="text-2xl font-bold mb-2">
              {selectedDiscussion.title}
            </h1>
            <p className="text-gray-700 mb-6">{selectedDiscussion.content}</p>

            {rootMessages.map((msg) => (
              <div key={msg.messageId} className="mb-6">
                <div className="p-4 border rounded bg-white shadow">
                  <p className="font-semibold text-sm">{msg.authorId}</p>
                  <p className="text-gray-800 mt-1">{msg.content}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDistanceToNow(msg.createdAt, { addSuffix: true })}
                  </p>
                </div>
                <div className="ml-6 mt-2">
                  {repliesTo(msg.messageId).map((reply) => (
                    <div
                      key={reply.messageId}
                      className="p-3 mt-2 border-l-4 border-blue-300 bg-gray-50 rounded"
                    >
                      <p className="text-sm font-medium">{reply.authorId}</p>
                      <p className="text-gray-700">{reply.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </>
        ) : (
          <p>No discussion selected.</p>
        )}
      </div>

      {/* Add Message Button and Input */}
      <div className="fixed bottom-0 right-0 w-3/4 bg-white border-t p-4">
        {!showInput ? (
          <button
            onClick={() => setShowInput(true)}
            className="bg-[#00a0c6] text-white px-4 py-2 rounded hover:bg-[#008bb0] transition"
          >
            Add Message
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 border p-2 rounded"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button
              onClick={() => {
                // message submission logic can go here later
              }}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
            >
              Submit
            </button>
            <button
              onClick={() => {
                setShowInput(false);
                setNewMessage('');
              }}
              className="text-gray-500 hover:text-red-500"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MockDiscussion;
