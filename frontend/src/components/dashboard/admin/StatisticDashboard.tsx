// // import StatisticsCard from "@/components/dashboard/admin/StatisticsCard";
// // import React, { useState, useEffect } from "react";

// // type StatsData = {
// //     [key: string]: string;
// // };

// // const mockData = [
// //     { label: "Total Users" },
// //     { label: "Total Events" },
// //     { label: "Total Invitations" },
// //     { label: "Pending Invitations" },
// //     { label: "Active Discussions" },
// //     { label: "Unread Notifications" },
// // ];

// // const StatisticDashboard: React.FC = () => {
// //     const [stats, setStats] = useState<StatsData>({});

// //     useEffect(() => {
// //         const fetchStats = async () => {
// //             try {
// //                 const response = await fetch("/api/stats"); // or full URL if needed
// //                 const data = await response.json();
// //                 setStats(data);
// //             } catch (error) {
// //                 console.error("Failed to fetch statistics:", error);
// //             }
// //         };

// //         fetchStats();
// //     }, []);

// //     return (
// //         <>
// //             <div className="w-full h-[690px] bg-[#D9D9D9] rounded-[20px] relative">
// //                 <div className="bg-[#E4F8FD] rounded-[20px] absolute top-[48px] bottom-[48px] left-[89px] right-[89px]">
// //                     <div className="absolute top-[30px] bottom-[30px] left-[46px] right-[46px]">
// //                         <div className="w-full h-[93px] mb-[10px]">
// //                             <div className="w-full h-[93px] mb-[10px] flex justify-center items-center">
// //                                 <span className="text-[#00B4D8] text-[48px] font-SFPro font-bold">
// //                                     Event Analytics
// //                                 </span>
// //                             </div>
// //                         </div>
// //                         <div className="w-full h-[431px] flex flex-col gap-[30px]">
// //                             <div className="flex gap-[50px] justify-center flex-grow">
// //                                 {mockData.slice(0, 3).map((item, index) => (
// //                                     <StatisticsCard
// //                                         key={index}
// //                                         label={item.label}
// //                                         value={
// //                                             stats[item.label] || "Loading..."
// //                                         }
// //                                     />
// //                                 ))}
// //                             </div>
// //                             <div className="flex gap-[50px] justify-center flex-grow">
// //                                 {mockData.slice(3).map((item, index) => (
// //                                     <StatisticsCard
// //                                         key={index + 3}
// //                                         label={item.label}
// //                                         value={
// //                                             stats[item.label] || "Loading..."
// //                                         }
// //                                     />
// //                                 ))}
// //                             </div>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </>
// //     );
// // };

// // export default StatisticDashboard;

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
