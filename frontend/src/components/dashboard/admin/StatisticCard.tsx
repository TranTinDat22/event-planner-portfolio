import React from "react";

type StatisticCardProps = {
    value: number | string;
    label: string;
};

const StatisticCard = ({ value, label }: StatisticCardProps) => {
    return (
        <div className="w-80 h-44 px-14 py-7 bg-cyan-100 rounded-[20px] inline-flex flex-col justify-start items-start gap-2.5">
            <div className="self-stretch flex-1 flex flex-col justify-end items-center gap-5">
                <div className="self-stretch p-2.5 inline-flex justify-center items-center gap-2.5">
                    <div className="text-center justify-center text-red-600/60 text-7xl font-bold font-['SF_Pro'] leading-none">
                        {value}
                    </div>
                </div>
                <div className="p-2.5 inline-flex justify-center items-center gap-2.5">
                    <div className="text-center justify-center text-blue-950 text-4xl font-bold font-['SF_Pro'] leading-none">
                        {label}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatisticCard;
