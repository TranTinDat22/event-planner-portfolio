import StatisticsCard from "@/components/dashboard/admin/StatisticsCard";
import React from "react";
const statsData = [
    { value: "1,250", label: "Total Users" },
    { value: "3,600", label: "Active Sessions" },
    { value: "420", label: "New Signups" },
    { value: "980", label: "Daily Visits" },
    { value: "75%", label: "Engagement Rate" },
    { value: "15", label: "Reports" },
];

const StatisticDashboard: React.FC = () => {
    return (
        <>
            <div className="w-full h-[690px] bg-[#D9D9D9] rounded-[20px] relative">
                <div className="bg-[#E4F8FD] rounded-[20px] absolute top-[48px] bottom-[48px] left-[89px] right-[89px]">
                    <div className="absolute top-[30px] bottom-[30px] left-[46px] right-[46px]">
                        <div className="w-full h-[93px] mb-[10px]">
                            <div className="w-full h-[93px] mb-[10px] flex justify-center items-center">
                                <span className="text-[#00B4D8] text-[48px] font-SFPro font-bold">
                                    Event Analytics
                                </span>
                            </div>
                        </div>
                        <div className="w-full h-[431px] flex flex-col gap-[30px]">
                            <div className="flex gap-[50px] justify-center flex-grow">
                                {statsData.slice(0, 3).map((item, index) => (
                                    <StatisticsCard
                                        key={index}
                                        value={item.value}
                                        label={item.label}
                                    />
                                ))}
                            </div>
                            <div className="flex gap-[50px] justify-center flex-grow">
                                {statsData.slice(3).map((item, index) => (
                                    <StatisticsCard
                                        key={index + 3}
                                        value={item.value}
                                        label={item.label}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
        </>
    );
};

export default StatisticDashboard;
