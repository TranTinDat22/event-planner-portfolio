const TopAttendedEvent = () => {
  return (
    <div className="w-[90vw] max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow outline-1 outline-cyan-500">
      <div className="self-stretch min-h-20 bg-white flex items-center justify-center">
        <div className="text-cyan-500 text-3xl font-bold font-['SF_Pro'] leading-loose text-center">
          Top attended events
        </div>
      </div>

      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-cyan-100 text-zinc-700 text-lg">
            <th className="px-3 py-5">Event Title</th>
            <th className="px-3 py-5">Organizer</th>
            <th className="px-3 py-5">Type</th>
            <th className="px-3 py-5">Date</th>
            <th className="px-3 py-5">Total Attendees</th>
          </tr>
        </thead>
        <tbody className="text-center text-black text-base">
          {[
            {
              title: "Through The Mist",
              organizer: "Khi Vui Ve",
              type: "Public",
              date: "22/01/2024",
              attendees: 500,
            },
            {
              title: "Through The Mist",
              organizer: "Khi Vui Ve",
              type: "Public",
              date: "22/01/2024",
              attendees: 500,
            },
            {
              title: "Through The Mist",
              organizer: "Khi Vui Ve",
              type: "Public",
              date: "22/01/2024",
              attendees: 500,
            },
          ].map((event, index) => (
            <tr key={index} className="border-t">
              <td className="px-3 py-5">{event.title}</td>
              <td className="px-3 py-5">{event.organizer}</td>
              <td className="px-3 py-5">{event.type}</td>
              <td className="px-3 py-5">{event.date}</td>
              <td className="p-3 text-zinc-600">{event.attendees}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopAttendedEvent;
