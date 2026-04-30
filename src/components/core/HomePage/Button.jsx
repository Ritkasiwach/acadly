import React from "react";
import { Link } from "react-router-dom";

const Button = ({ children, active, linkto }) => {
  return (
    <Link to={linkto}>
      <div
        className={`text-center text-[13px] sm:text-[16px] px-6 py-3 rounded-md font-bold transition-all duration-300 ${
          active
            ? "bg-gradient-to-r from-yellow-50 to-yellow-25 text-white shadow-[0_4px_15px_rgba(99,102,241,0.3)] hover:shadow-[0_6px_25px_rgba(99,102,241,0.45)] hover:translate-y-[-1px]"
            : "bg-richblack-800 text-richblack-5 border border-richblack-700 hover:bg-richblack-700"
        } hover:scale-[0.98]`}
      >
        {children}
      </div>
    </Link>
  );
};

export default Button;