interface SystemSummaryProps {
    data: number;
    label: string;
}

const SummaryCard: React.FC<SystemSummaryProps> = ({ data, label }) => {
    return (
        <>
            <div className="self-stretch flex-1 flex flex-col justify-center items-center">
                <div className="self-stretch flex-1 px-2.5 inline-flex justify-center items-center">
                    <div className="flex-1 self-stretch text-right justify-center text-blue-950 text-6xl font-bold font-['SF_Pro'] leading-none">
                        {data}
                    </div>
                </div>
                <div className="self-stretch flex-1 px-2.5 inline-flex justify-center items-center gap-2.5">
                    <div className="flex-1 self-stretch text-right justify-center text-blue-950 text-2xl font-bold font-['SF_Pro'] leading-none">
                        {label}
                    </div>
                </div>
            </div>
        </>
    );
};

export default SummaryCard;
