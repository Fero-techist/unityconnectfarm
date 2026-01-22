import React from "react";

const Statcircle = ({ value, label }) => {
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="#fff"
              strokeWidth="4"
              fill="none"
              opacity="0.4"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="#404A3D"
              strokeWidth="4"
              fill="none"
              strokeDasharray="175"
              strokeDashoffset="40"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
            {value}
          </span>
        </div>

        <p className="text-sm font-medium text-[#404A3D] max-w-25">{label}</p>
      </div>
    </div>
  );
};

export default Statcircle;
