import React from "react";

/**
 * Small inline SVG flags so they render identically on every platform
 * (Windows does not render flag emojis) and without external requests.
 *
 * Receives the flag identity from the locale registry (`flag`), not the
 * locale code. Unknown flags render a neutral placeholder instead of
 * borrowing another locale's flag.
 */
const LanguageFlag = ({ flag, className = "" }) => {
  const common = {
    viewBox: "0 0 60 36",
    width: 18,
    height: 11,
    "aria-hidden": "true",
    focusable: "false",
    className: `inline-block shrink-0 rounded-[2px] ring-1 ring-white/15 ${className}`,
  };

  if (flag === "es") {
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

  if (flag === "ca") {
    return (
      <svg {...common}>
        <rect width="60" height="36" fill="#FCDD09" />
        {[4, 12, 20, 28].map((y) => (
          <rect key={y} y={y} width="60" height="4" fill="#DA121A" />
        ))}
      </svg>
    );
  }

  if (flag === "gb") {
    return (
      <svg {...common}>
        <rect width="60" height="36" fill="#012169" />
        <path d="M0 0 L60 36 M60 0 L0 36" stroke="#fff" strokeWidth="7" />
        <path d="M0 0 L60 36 M60 0 L0 36" stroke="#C8102E" strokeWidth="3" />
        <path d="M30 0 V36 M0 18 H60" stroke="#fff" strokeWidth="11" />
        <path d="M30 0 V36 M0 18 H60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    );
  }

  // Neutral placeholder: no flag identity configured in the registry.
  return (
    <svg {...common}>
      <rect width="60" height="36" fill="#3f3f46" />
      <circle cx="30" cy="18" r="9" fill="none" stroke="#d4d4d8" strokeWidth="3" />
    </svg>
  );
};

export default LanguageFlag;
