import React from "react";

export const Zentraa = ({
  className = "",
  color = "#00ADD8", // your logo's blue color
}: {
  className?: string;
  color?: string;
}) => {
  return (
    <span
      className={`inline-flex items-center font-extrabold tracking-tight ${className}`}
      style={{ color }}
    >
      <span className="text-[2rem] sm:text-[2.5rem] leading-none">Zentra</span>

      {/* Custom Zentraa molecule symbol */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={color}
        className="ml-1 w-6 h-6 sm:w-7 sm:h-7"
        style={{ transform: "translateY(2px)" }}
      >
        <circle cx="12" cy="4" r="1.8" />
        <circle cx="4" cy="12" r="1.8" />
        <circle cx="12" cy="20" r="1.8" />
        <circle cx="20" cy="12" r="1.8" />
        <circle cx="17" cy="7" r="1.4" />
        <circle cx="7" cy="17" r="1.4" />
        <path
          d="M12 4 L17 7 L20 12 L17 17 L12 20 L7 17 L4 12 L7 7 Z"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="text-[2rem] sm:text-[2.5rem] leading-none">a</span>
    </span>
  );
};
