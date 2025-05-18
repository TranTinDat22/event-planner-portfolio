import React from "react";
import SummaryCard from "@/components/statistics/SystemSummaryCard";

interface SystemSummaryProps {
    totalEvents: number;
    totalInvitations: number;
    totalNotifications: number;
    totalUsers: number;
}

const SystemSummary: React.FC<SystemSummaryProps> = ({
    totalEvents,
    totalInvitations,
    totalNotifications,
    totalUsers,
}) => {
    return (
        <>
            <div className="w-[1440px] h-80 px-7 py-5 rounded-[20px] inline-flex flex-col justify-start items-start gap-2.5">
                <div className="self-stretch flex-1 px-5 py-7 bg-neutral-50 rounded-[20px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)] flex flex-col justify-start items-start gap-2.5">
                    <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-12">
                        <div className="self-stretch inline-flex justify-center items-start gap-2.5">
                            <div className="w-[1169px] text-center justify-center text-blue-950 text-5xl font-bold font-['SF_Pro'] leading-none">
                                System Summary
                            </div>
                        </div>
                        <div className="self-stretch h-36 flex flex-col justify-start items-start gap-5">
                            <div className="self-stretch flex-1 inline-flex justify-center items-center gap-12">
                                <div className="flex-1 self-stretch pt-7 pb-2.5 bg-[#D0EBFF] rounded-[20px] inline-flex flex-col justify-start items-center">
                                    <SummaryCard
                                        data={totalEvents}
                                        label="Total Events"
                                    />
                                </div>
                                <div className="flex-1 self-stretch pt-7 pb-2.5 bg-[#B2F0E7] rounded-[20px] inline-flex flex-col justify-center items-center gap-2.5">
                                    <SummaryCard
                                        data={totalInvitations}
                                        label="Total Invitations"
                                    />
                                </div>
                                <div className="flex-1 self-stretch pt-7 pb-2.5 bg-[#FFE7D9] rounded-[20px] inline-flex flex-col justify-center items-center gap-2.5">
                                    <SummaryCard
                                        data={totalNotifications}
                                        label="Total Notifications"
                                    />
                                </div>
                                <div className="flex-1 self-stretch pt-7 pb-2.5 bg-[#FFF5D1] rounded-[20px] inline-flex flex-col justify-center items-center gap-2.5">
                                    <SummaryCard
                                        data={totalUsers}
                                        label="Total Users"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SystemSummary;
