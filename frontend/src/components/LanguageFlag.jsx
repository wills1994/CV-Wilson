import React from "react";

/**
 * Small inline SVG flags so they render identically on every platform
 * (Windows does not render flag emojis) and without external requests.
 */
const LanguageFlag = ({ code, className = "" }) => {
  const common = {
    viewBox: "0 0 60 36",
    width: 18,
    height: 11,
    "aria-hidden": "true",
    focusable: "false",
    className: `inline-block shrink-0 rounded-[2px] ring-1 ring-white/15 ${className}`,
  };

  if (code === "es") {
    return (
      <svg {...common}>
        <rect width="60" height="36" fill="#AA151B" />
        <rect y="9" width="60" height="18" fill="#F1BF00" />
        <rect x="10" y="13" width="7" height="10" rx="1" fill="#AA151B" />
        <rect x="11.5" y="15" width="4" height="6" rx="0.5" fill="#F1BF00" />
        <rect x="12.5" y="16.5" width="2" height="3" fill="#AA151B" />
      </svg>
    );
  }

  if (code === "ca") {
    return (
      <svg {...common}>
        <rect width="60" height="36" fill="#FCDD09" />
        {[4, 12, 20, 28].map((y) => (
          <rect key={y} y={y} width="60" height="4" fill="#DA121A" />
        ))}
      </svg>
    );
  }

  // English -> United Kingdom
  return (
    <svg {...common}>
      <rect width="60" height="36" fill="#012169" />
      <path d="M0 0 L60 36 M60 0 L0 36" stroke="#fff" strokeWidth="7" />
      <path d="M0 0 L60 36 M60 0 L0 36" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0 V36 M0 18 H60" stroke="#fff" strokeWidth="11" />
      <path d="M30 0 V36 M0 18 H60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
};

export default LanguageFlag;
