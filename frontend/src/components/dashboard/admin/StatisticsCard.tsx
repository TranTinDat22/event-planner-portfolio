// // import React from "react";

// // type StatisticsCardProps = {
// //     value: string;
// //     label: string;
// // };

// // const StatisticsCard: React.FC<StatisticsCardProps> = ({ label, value }) => {
// //     return (
// //         <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
// //             <div className="flex-1 flex flex-col justify-center items-center">
// //                 <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
// //                     <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
// //                         {value ? value : "1,250"}
// //                     </div>
// //                 </div>
// //                 <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
// //                     <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
// //                         {label}
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };
// // export default StatisticsCard;

// import { statisticsLabels } from "@/types/statisticsLabelsTypes";
// import { StatisticsType } from "@/types/statisticsType";

// interface StatisticDashboardProps {
//     data: StatisticsType;
// }

// const StatisticCard: React.FC<StatisticDashboardProps> = ({ data }) => {
//     return (
//         <div>
//             {Object.entries(statisticsLabels).map(([key, label]) => {
//                 const value = data[key as keyof StatisticsType];

//                 const renderValue = () => {
//                     if (
//                         typeof value === "number" ||
//                         typeof value === "string"
//                     ) {
//                         return <span>{value}</span>;
//                     }
//                     if (Array.isArray(value)) {
//                         return (
//                             <ul className="list-disc list-inside ml-4">
//                                 {value.map((item, index) => (
//                                     <li key={index}>{JSON.stringify(item)}</li>
//                                 ))}
//                             </ul>
//                         );
//                     }
//                     if (typeof value === "object" && value !== null) {
//                         return (
//                             <ul className="list-disc list-inside ml-4">
//                                 {Object.entries(value).map(([k, v]) => (
//                                     <li key={k}>
//                                         {k}: {v as string | number}
//                                     </li>
//                                 ))}
//                             </ul>
//                         );
//                     }
//                     return <span>–</span>;
//                 };

//                 return (
//                     <div key={key} className="mb-2">
//                         <strong>{label}:</strong> {renderValue()}
//                     </div>
//                 );
//             })}
//         </div>
//     );
// };

// export default StatisticCard;
