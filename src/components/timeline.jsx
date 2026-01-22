import React from "react";

const Timeline = ({ year, title, text }) => {
  return (
    <div>
      <div className="relative">
        <p className="text-4xl font-light text-[#cfcfcf]">{year}</p>

        <div className="mt-4">
          <span className="block w-2 h-2 bg-green-600 rounded-full mb-3" />
          <h4 className="font-semibold text-[#404A3D] mb-2">{title}</h4>
          <p className="text-sm text-[#6b6b6b]">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
