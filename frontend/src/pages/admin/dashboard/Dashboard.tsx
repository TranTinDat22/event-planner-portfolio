// import StatisticDashboard from "@/components/dashboard/admin/StatisticDashboard";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchStatistics } from "@/redux/slices/statisticsSlice";
// import { RootState, AppDispatch } from "@/redux/store";

// const AdminDashboard = () => {
//     const dispatch = useDispatch<AppDispatch>();
//     const statistics = useSelector((state: RootState) => state.statistics.data);
//     const loading = useSelector((state: RootState) => state.statistics.loading);

//     useEffect(() => {
//         dispatch(fetchStatistics());
//     }, [dispatch]);

//     if (loading) {
//         return <div>Loading...</div>;
//     }

    
//     return (
//         <>
//             <div className="w-full h-[690px] bg-[#D9D9D9] rounded-[20px] relative">
//                 <div className="bg-[#E4F8FD] rounded-[20px] absolute top-[48px] bottom-[48px] left-[89px] right-[89px]">
//                     <div className="absolute top-[30px] bottom-[30px] left-[46px] right-[46px]">
//                         <div className="w-full h-[93px] mb-[10px]">
//                             <div className="w-full h-[93px] mb-[10px] flex justify-center items-center">
//                                 <span className="text-[#00B4D8] text-[48px] font-SFPro font-bold">
//                                     Event Analytics
//                                 </span>
//                             </div>
//                         </div>

//                         <StatisticDashboard data={statistics} />
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default AdminDashboard;

// {/* <div className="w-full h-[431px] flex flex-col gap-[30px]">
//     <div className="flex gap-[50px] justify-center flex-grow">
//         {/* Card 1 */}
//         <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
//             <div className="flex-1 flex flex-col justify-center items-center">
//                 <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
//                     <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
//                         1,250
//                     </div>
//                 </div>
//                 <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
//                     <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
//                         Total Users
//                     </div>
//                 </div>
//             </div>
//         </div>
//         {/* Card 2 */}
//         <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
//             <div className="flex-1 flex flex-col justify-center items-center">
//                 <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
//                     <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
//                         1,250
//                     </div>
//                 </div>
//                 <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
//                     <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
//                         Total Users
//                     </div>
//                 </div>
//             </div>
//         </div>
//         {/* Card 3 */}
//         <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
//             <div className="flex-1 flex flex-col justify-center items-center">
//                 <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
//                     <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
//                         1,250
//                     </div>
//                 </div>
//                 <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
//                     <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
//                         Total Users
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>
//     {/* Row 2 */}
//     <div className="flex gap-[50px] justify-center flex-grow">
//         {/* Card 4 */}
//         <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
//             <div className="flex-1 flex flex-col justify-center items-center">
//                 <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
//                     <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
//                         1,250
//                     </div>
//                 </div>
//                 <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
//                     <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
//                         Total Users
//                     </div>
//                 </div>
//             </div>
//         </div>
//         {/* Card 5 */}
//         <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
//             <div className="flex-1 flex flex-col justify-center items-center">
//                 <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
//                     <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
//                         1,250
//                     </div>
//                 </div>
//                 <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
//                     <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
//                         Total Users
//                     </div>
//                 </div>
//             </div>
//         </div>
//         {/* Card 6 */}
//         <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
//             <div className="flex-1 flex flex-col justify-center items-center">
//                 <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
//                     <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
//                         1,250
//                     </div>
//                 </div>
//                 <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
//                     <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
//                         Total Users
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>
// </div>; */}
