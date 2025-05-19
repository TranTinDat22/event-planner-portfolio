// Props interface for the summary card component
interface SystemSummaryProps {
    data: number; // The numeric value to display (e.g., a statistic)
    label: string; // The label describing the data
}

// Functional component to display a summary card with a value and label
const SummaryCard: React.FC<SystemSummaryProps> = ({ data, label }) => {
    return (
        <>
            {/* Container for the summary card */}
            <div className="self-stretch flex-1 flex flex-col justify-center items-center">
                {/* Section for displaying the numeric data */}
                <div className="self-stretch flex-1 px-2.5 inline-flex justify-center items-center">
                    <div className="flex-1 self-stretch text-right justify-center text-blue-950 text-6xl font-bold font-['SF_Pro'] leading-none">
                        {data}
                    </div>
                </div>
                {/* Section for displaying the label */}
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
