interface EventAnalyticsProps {
    totalEvents: number;
    totalInvitations: number;
    acceptedRate?: number;
}

const EventAnalytics: React.FC<EventAnalyticsProps> = ({
    totalEvents,
    totalInvitations,
    acceptedRate,
}) => {
    return (
        <>
            {/* Event Analytics */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5">
                <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                    Events Analytics
                </div>

                <div className="w-[95vw] max-w-screen-sm sm:max-w-none h-auto lg:h-50 bg-cyan-200 rounded-[20px] flex flex-row justify-center items-center gap-4 lg:gap-30 p-5 lg:mx-10 overflow-hidden">
                    {/* Card 1 */}
                    <div className="w-1/3 lg:w-1/5 min-w-[90px] h-20 sm:h-30 bg-cyan-500 rounded-[15px] flex flex-col justify-center items-center px-1">
                        <div className="text-white text-2xl sm:text-5xl font-bold tracking-wide leading-none">
                            {totalEvents}
                        </div>
                        <div className="text-white text-xs sm:text-base font-normal text-center leading-tight">
                            Total Events Created
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="w-1/3 lg:w-1/5 min-w-[90px] h-20 sm:h-30 bg-cyan-500 rounded-[15px] flex flex-col justify-center items-center px-1">
                        <div className="text-white text-2xl sm:text-5xl font-bold tracking-wide leading-none">
                            {totalInvitations}
                        </div>
                        <div className="text-white text-xs sm:text-base font-normal text-center leading-tight">
                            Total Invitations Sent
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="w-1/3 lg:w-1/5 min-w-[90px] h-20 sm:h-30 bg-cyan-500 rounded-[15px] flex flex-col justify-center items-center px-1">
                        <div className="text-white text-2xl sm:text-5xl font-bold tracking-wide leading-none">
                            {acceptedRate !== undefined
                                ? Math.round(acceptedRate * 100) + "%"
                                : "50%"}
                        </div>
                        <div className="text-white text-xs sm:text-base font-normal text-center leading-tight">
                            Accepted
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EventAnalytics;
