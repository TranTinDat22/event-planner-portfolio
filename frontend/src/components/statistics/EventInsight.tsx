interface EventInsightProps {
  upcomingEvents: number;
  pastEvents: number;
  topOrganizers: {
    count: number;
    organizerId: string;
  }[];
}

const EventInsight: React.FC<EventInsightProps> = ({
  upcomingEvents,
  pastEvents,
  topOrganizers,
}) => {
  return (
    <div className="w-[90vw] max-w-[1440px]  py-5 flex flex-col gap-2.5">
      <div className="w-full flex flex-col gap-7">
        <div className="w-full flex flex-col items-center py-3">
          <h2 className="text-cyan-500 text-5xl font-bold leading-none">Event Insights</h2>
        </div>

        <div className="flex gap-14">
          {/* Event Cards */}
          <div className="flex-1 bg-cyan-100/50 p-7 rounded-2xl flex flex-col gap-9">
            {[{
              title: "Upcoming Events",
              subtitle: "Less than 10 days coming",
              count: upcomingEvents
            }, {
              title: "Past Events",
              subtitle: "Over 30 days",
              count: pastEvents
            }].map((section, idx) => (
              <div key={idx} className="bg-white px-4 py-7 rounded-2xl flex justify-between items-center">
                <div className="flex flex-col gap-5">
                  <div className="text-black text-4xl font-bold">{section.title}</div>
                  <div className="text-zinc-500 text-xl">{section.subtitle}</div>
                </div>
                <div className="text-cyan-500 text-6xl font-bold">{section.count}</div>
              </div>
            ))}
          </div>

          {/* Top Organizers Table */}
          <div className="flex-1 bg-white p-6 rounded-2xl border border-cyan-500">
            <div className="h-full flex flex-col">
              <h3 className="text-cyan-500 text-2xl font-bold mb-4">Top 3 Event Organizers</h3>
              <div className="overflow-x-auto h-full">
                <table className="h-full min-w-full text-left text-xl">
                  <thead className="bg-zinc-400/20 text-zinc-500 font-semibold">
                    <tr>
                      <th className="px-3 py-2.5">Number</th>
                      <th className="px-3 py-2.5">Name</th>
                      <th className="px-3 py-2.5">Total Events Organize</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topOrganizers.map((organizer, index) => (
                      <tr key={organizer.organizerId} className="border-t">
                        <td className="px-3 py-2.5">{String(index + 1).padStart(2, "0")}</td>
                        <td className="px-3 py-2.5">{organizer.organizerId}</td>
                        <td className="px-3 py-2.5 text-zinc-600">{organizer.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default EventInsight;
