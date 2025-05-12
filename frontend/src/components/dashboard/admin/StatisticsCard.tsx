import React from "react";

const StatisticsCard = () => {
    return (
        <div className="flex-1 px-[60px] py-[29px] bg-[#C3F5FF] rounded-[20px] flex flex-col justify-center items-center gap-[10px]">
            <div className="flex-1 flex flex-col justify-center items-center">
                <div className="w-[227.67px] h-[86.5px] flex justify-center items-center">
                    <div className="text-center flex flex-col text-[rgba(255,0,19.16,0.59)] text-[80px] font-SFPro font-bold leading-[15px]">
                        1,250
                    </div>
                </div>
                <div className="w-[227.67px] h-[47px] flex justify-center items-center gap-[10px]">
                    <div className="flex-1 text-center flex flex-col text-[#1D3557] text-[36px] font-SFPro font-bold leading-[15px]">
                        Total Users
                    </div>
                </div>
            </div>
        </div>
    );
};
export default StatisticsCard;
