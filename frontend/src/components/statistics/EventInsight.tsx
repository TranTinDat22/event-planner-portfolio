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
    <div className="w-[1440px] h-[543px] px-7 py-5 inline-flex flex-col justify-start items-start gap-2.5">
      <div className="w-[1380px] h-[494px] flex flex-col justify-start items-start gap-7">
        <div className="self-stretch px-80 py-3 flex flex-col justify-start items-start gap-2.5">
          <div className="self-stretch h-12 p-2.5 inline-flex justify-center items-center gap-2.5">
            <div className="text-center justify-center text-cyan-500 text-5xl font-bold font-['SF_Pro'] leading-none">
              Event Insights
            </div>
          </div>
        </div>
        <div className="self-stretch flex-1 inline-flex justify-start items-center gap-14">
          <div className="flex-1 self-stretch px-7 py-9 bg-cyan-100/50 rounded-[20px] inline-flex flex-col justify-start items-start gap-2.5">
            <div className="self-stretch flex-1 flex flex-col justify-center items-center gap-9">
              <div className="self-stretch flex-1 px-4 py-7 bg-white rounded-[20px] flex flex-col justify-center items-start gap-2.5">
                <div className="self-stretch flex-1 pl-2.5 inline-flex justify-end items-center gap-24">
                  <div className="flex-1 self-stretch inline-flex flex-col justify-start items-center gap-5">
                    <div className="self-stretch flex-1 p-2.5 inline-flex justify-center items-center gap-2.5">
                      <div className="flex-1 self-stretch justify-center text-black text-4xl font-bold font-['SF_Pro'] leading-none">
                        Upcoming Events
                      </div>
                    </div>
                    <div className="self-stretch flex-1 pl-2.5 inline-flex justify-start items-center gap-2.5">
                      <div className="flex-1 h-6 justify-center text-zinc-500 text-xl font-normal font-['SF_Pro'] leading-none">
                        Less than 10 days coming
                      </div>
                    </div>
                  </div>
                  <div className="self-stretch p-2.5 flex justify-end items-center gap-2.5">
                    <div className="text-right justify-center text-cyan-500 text-6xl font-bold font-['SF_Pro'] leading-none">
                      {upcomingEvents}
                    </div>
                  </div>
                </div>
              </div>
              <div className="self-stretch flex-1 px-4 py-7 bg-white rounded-[20px] flex flex-col justify-start items-start gap-2.5">
                <div className="self-stretch flex-1 pl-2.5 inline-flex justify-center items-center gap-24">
                  <div className="flex-1 self-stretch inline-flex flex-col justify-start items-center gap-5">
                    <div className="self-stretch flex-1 p-2.5 inline-flex justify-center items-center gap-2.5">
                      <div className="flex-1 self-stretch justify-center text-black text-4xl font-bold font-['SF_Pro'] leading-none">
                        Past Events
                      </div>
                    </div>
                    <div className="self-stretch flex-1 pl-2.5 inline-flex justify-start items-center gap-2.5">
                      <div className="flex-1 h-6 justify-center text-zinc-500 text-xl font-normal font-['SF_Pro'] leading-none">
                        Over 30 days
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 self-stretch p-2.5 flex justify-center items-center gap-2.5">
                    <div className="flex-1 self-stretch text-right justify-center text-cyan-500 text-6xl font-bold font-['SF_Pro'] leading-none">
                      {pastEvents}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 self-stretch px-6 py-[3px] bg-white rounded-[20px] outline-1 outline-offset-[-1px] outline-cyan-500 inline-flex flex-col justify-start items-start gap-2.5">
            <div className="self-stretch flex-1 py-2.5 flex flex-col justify-start items-start">
              <div className="self-stretch flex-1 bg-white rounded flex flex-col justify-start items-start overflow-hidden">
                <div className="self-stretch flex-1 min-h-20 bg-white inline-flex justify-center items-center overflow-hidden">
                  <div
                    data-type="Header"
                    className="flex-1 self-stretch inline-flex flex-col justify-center items-start"
                  >
                    <div className="self-stretch px-3 py-2.5 inline-flex justify-start items-start overflow-hidden">
                      <div className="flex-1 justify-start text-cyan-500 text-2xl font-bold font-['SF_Pro'] leading-loose">
                        Top 3 Event Organizers
                      </div>
                    </div>
                  </div>
                </div>
                {/* Table Layout */}
                <div className="w-full h-full overflow-x-auto">
                  <table className="min-w-full h-full bg-white rounded-2xl overflow-hidden">
                    <thead className="bg-zinc-400/20">
                      <tr>
                        <th className="text-zinc-500 text-left text-2xl font-['SF_Pro'] leading-loose px-3 py-2.5">
                          Number
                        </th>
                        <th className="text-zinc-500 text-left text-2xl font-['SF_Pro'] leading-loose px-3 py-2.5">
                          Name
                        </th>
                        <th className="text-zinc-500 text-left text-2xl font-['SF_Pro'] leading-loose px-3 py-2.5">
                          Total Events Organize
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {topOrganizers.map((organizer, index) => (
                        <tr key={organizer.organizerId} className="border-t">
                          <td className="text-black text-xl font-['SF_Pro'] leading-relaxed px-3 py-2.5">
                            {String(index + 1).padStart(2, "0")}
                          </td>
                          <td className="text-black text-xl font-['SF_Pro'] leading-relaxed px-3 py-2.5">
                            {organizer.organizerId}
                          </td>
                          <td className="text-zinc-600 text-xl font-normal font-['SF_Pro'] leading-relaxed px-3 py-2.5">
                            {organizer.count}
                          </td>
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
    </div>
  );
};

export default EventInsight;
