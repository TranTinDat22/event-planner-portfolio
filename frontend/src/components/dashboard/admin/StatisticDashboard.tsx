import StatisticsCard from "@/components/dashboard/admin/StatisticsCard";
import React from "react";
import { StatisticsType } from "@/types/statisticsType";
import { statisticsLabels } from "@/types/statisticsLabelsTypes";

type StatsData = {
    data: StatisticsType;
};

const StatisticDashboard: React.FC<StatsData> = ({ data }) => {
    return (
        <>
            <div className="w-full h-[431px] flex flex-col gap-[30px]">
                <div className="flex gap-[50px] justify-center flex-grow">
                    {Object.entries(statisticsLabels).map(([key, label]) => {
                        const value = data[key as keyof StatisticsType];

                        if (
                            typeof value === "number" ||
                            typeof value === "string"
                        ) {
                            return (
                                <StatisticsCard
                                    key={key}
                                    label={label}
                                    value={value.toString()}
                                />
                            );
                        }

                        return null;
                    })}
                </div>
                {/* <div className="flex gap-[50px] justify-center flex-grow">
                    {mockData.slice(3).map((item, index) => (
                        <StatisticsCard
                            key={index + 3}
                            label={item.label}
                            value={stats[item.label] || "Loading..."}
                        />
                    ))}
                </div> */}
            </div>
        </>
    );
};

export default StatisticDashboard;

// import StatisticCard from "@/components/dashboard/admin/StatisticsCard";
// import { useSelector } from "react-redux";
// import { RootState } from "@/redux/store";
// import { StatisticsType } from "@/types/statisticsType";

// interface StatisticDashboardProps {
//     data: StatisticsType;
// }

// const StatisticDashboard: React.FC<StatisticDashboardProps> = ({ data }) => {
//     console.log(data);
//     return (
//         <div>
//             <StatisticCard data={data} />
//         </div>
//     );
// };

// export default StatisticDashboard;
