interface RoleDistributionProps {
    adminPercent: number; // Tỉ lệ phần trăm của Admin
    userPercent: number; // Tỉ lệ phần trăm của User
}

const RoleDistribution : React.FC<RoleDistributionProps> = ({ adminPercent, userPercent }) => {
  return (
    <div className="w-full max-w-md mx-auto p-4">
      <div className="mb-4 text-center font-semibold text-lg">
        Role Distribution
      </div>
      {/* Đường thẳng chia tỉ lệ */}
      <div className="w-full h-6 flex rounded-full overflow-hidden bg-gray-300">
        <div
          className="bg-cyan-500"
          style={{ width: `${adminPercent}%` }}
        ></div>
        <div className="bg-pink-500" style={{ width: `${userPercent}%` }}></div>
      </div>
      {/* Chú thích */}
      <div className="flex justify-center gap-8 mt-3 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-cyan-500 rounded"></div>
          <span>Admin ({adminPercent}%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-pink-500 rounded"></div>
          <span>User ({userPercent}%)</span>
        </div>
      </div>
    </div>
  );
};

export default RoleDistribution;