import { useAppSelector } from "@/hooks/useAuth";
import { formatDistanceToNow } from "date-fns";
import { useDiscussionData } from "@/hooks/useDiscussionData";
import { useEffect, useState } from "react";
import { navigate } from "@/helpers/navigate";
import { RoutePath } from "@/constants/route.constants";

export default function Discussion() {
    const user = useAppSelector((state) => state.auth.user);
    const userId = user?._id;
    const {
        discussions,
        selectedDiscussion,
        selectedDiscussionId,
        setSelectedDiscussionId,
        rootMessages,
        repliesMap,
        loading,
        error,
        createNewMessage,
    } = useDiscussionData(userId || "");

    const [showInput, setShowInput] = useState(false);
    const [newMessage, setNewMessage] = useState("");

    useEffect(() => {
        if (error) {
            alert(error);
        }
    }, [error]);

    if (!userId) {
        navigate(RoutePath.LOGIN);
        return null;
    }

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
                                ? "bg-[#d0f0ff]"
                                : "hover:bg-[#f0faff]"
                        }`}
                    >
                        <p className="font-medium">{d.title}</p>
                        <p className="text-xs text-gray-600">
                            {formatDistanceToNow(new Date(d.createdAt), {
                                addSuffix: true,
                            })}
                        </p>
                    </div>
                ))}
            </div>

            {/* Thread */}
            <div className="w-3/4 flex flex-col h-full">
                <div className="flex-1 overflow-y-auto p-6 pb-28 scroll-smooth">
                    {selectedDiscussion ? (
                        <>
                            <h1 className="text-2xl font-bold mb-2">
                                {selectedDiscussion.title}
                            </h1>
                            <p className="text-gray-700 mb-6">
                                {selectedDiscussion.content}
                            </p>

                            {rootMessages.map((msg) => (
                                <div key={msg.messageId} className="mb-6">
                                    <div className="p-4 border rounded bg-white shadow">
                                        <p className="font-semibold text-sm text-blue-700">
                                            {msg.authorName === "System"
                                                ? "System Message"
                                                : `Organizer: ${msg.authorName}`}
                                        </p>
                                        <p className="text-gray-800 mt-1">
                                            {msg.content}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {formatDistanceToNow(
                                                new Date(msg.createdAt),
                                                {
                                                    addSuffix: true,
                                                }
                                            )}
                                        </p>
                                    </div>
                                    <div className="ml-6 mt-2">
                                        {(repliesMap[msg.messageId] || []).map(
                                            (reply) => (
                                                <div
                                                    key={reply.messageId}
                                                    className="p-3 mt-2 border-l-4 border-blue-300 bg-gray-50 rounded"
                                                >
                                                    <p className="text-sm font-medium">
                                                        {reply.authorName}
                                                    </p>
                                                    <p className="text-gray-700">
                                                        {reply.content}
                                                    </p>
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {formatDistanceToNow(
                                                            new Date(
                                                                reply.createdAt
                                                            ),
                                                            {
                                                                addSuffix: true,
                                                            }
                                                        )}
                                                    </p>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : (
                        <p>No discussion selected.</p>
                    )}
                </div>

                {/* Chat Bar */}
                <div className="bg-white border-t p-4">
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
                                onClick={async () => {
                                    if (newMessage.trim()) {
                                        await createNewMessage(newMessage);
                                        setNewMessage("");
                                    }
                                }}
                                disabled={loading || !newMessage.trim()}
                                className={`bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition ${
                                    loading ? "opacity-50" : ""
                                }`}
                            >
                                {loading ? "Sending..." : "Submit"}
                            </button>
                            <button
                                onClick={() => {
                                    setShowInput(false);
                                    setNewMessage("");
                                }}
                                className="text-gray-500 hover:text-red-500"
                            >
                                Cancel
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
