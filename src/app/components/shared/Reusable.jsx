import React from "react";

const Reusable = ({ children }) => {
  return (
    <div
      className="relative py-6 font-bold text-md
        bg-linear-to-r from-[#ff8870] to-[#ff5634]
        bg-clip-text text-transparent group"
    >
      {children}

      <span
        className="absolute left-0 -bottom-0.75 h-0.75 w-0
        bg-[#ff5634] transition-all duration-300 group-hover:w-full"
      ></span>
    </div>
  );
};

export default Reusable;
