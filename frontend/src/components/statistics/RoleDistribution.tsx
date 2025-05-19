interface RoleDistributionProps {
    roleDistribution: { _id: string; count: number }[];
}
const RoleDistribution: React.FC<RoleDistributionProps> = ({
    roleDistribution,
}) => {
    const total = roleDistribution.reduce((sum, r) => sum + r.count, 0);

    return (
        <div className="w-full max-w-2xl mx-auto p-6">
            {/* Title Section */}
            <div className="self-stretch min-h-20 flex items-center justify-center">
                <div className="text-cyan-500 text-3xl font-bold font-['SF_Pro'] leading-loose text-center">
                    Role Distribution
                </div>
            </div>

            {/* Distribution Bar */}
            <div className="w-full h-8 flex rounded-full overflow-hidden bg-cyan-100 shadow-inner">
                {roleDistribution.map(({ _id, count }) => {
                    const role = _id;
                    const widthPercent = (count / total) * 100;
                    const bgColor =
                        role.toLowerCase() === "admin" ? "bg-cyan-500" : "bg-cyan-300"; // Use two tones of cyan: dark & light

                    return (
                        <div
                            key={role}
                            className={`${bgColor} transition-all duration-300`}
                            style={{ width: `${widthPercent}%` }}
                            title={`${role}: ${count} (${widthPercent.toFixed(1)}%)`}
                        ></div>
                    );
                })}
            </div>

            {/* Role Legend */}
            <div className="flex justify-center gap-8 mt-4 text-base">
                {roleDistribution.map(({ _id, count }) => {
                    const role = _id;
                    const widthPercent = ((count / total) * 100).toFixed(1);
                    const bgColor =
                        role.toLowerCase() === "admin" ? "bg-cyan-500" : "bg-cyan-300";

                    return (
                        <div key={role} className="flex items-center gap-2">
                            <div className={`${bgColor} w-5 h-5 rounded`}></div>
                            <span className="text-zinc-700 font-medium">
                                {role} ({widthPercent}%)
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RoleDistribution;
