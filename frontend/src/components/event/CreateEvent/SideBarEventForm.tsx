interface SideBarProps {
    step: number;
}

const SideBarEventForm: React.FC<SideBarProps> = ({ step }) => {
  return (
    <>
      {/* Sidebar for navigation between steps */}
      <div className="bg-cyan-500 p-8 rounded-l-2xl text-white flex flex-col space-y-8">
        <div>
          <span
            className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${
              step === 1
                ? "border-white bg-white text-cyan-500"
                : "border-white"
            } font-bold`}
          >
            1
          </span>
          <p className="mt-2 uppercase tracking-wide">Basic Event Info</p>
        </div>
        <div>
          <span
            className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${
              step === 2
                ? "border-white bg-white text-cyan-500"
                : "border-white"
            } font-bold`}
          >
            2
          </span>
          <p className="mt-2 uppercase tracking-wide">Finish Your Form</p>
        </div>
      </div>
    </>
  );
};

export default SideBarEventForm;