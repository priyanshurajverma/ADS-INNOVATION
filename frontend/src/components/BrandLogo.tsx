import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "badge" | "transparent";
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "",
  size = "md",
  variant = "badge",
}) => {
  const heights = {
    sm: "h-9",
    md: "h-12",
    lg: "h-16",
  };

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      {variant === "badge" ? (
        <div className="bg-white rounded-xl px-3 py-1 shadow-md border border-slate-200/60 flex items-center justify-center transition-transform hover:scale-[1.02]">
          {/* Exact original company logo uploaded by user */}
          <img
            src="/images/ads-logo.jpg"
            alt="ADS INNOVATION - You Imagine We Deliver"
            className={`${heights[size]} w-auto object-contain block`}
            loading="eager"
          />
        </div>
      ) : (
        <div className="flex items-center">
          <img
            src="/images/ads-logo-transparent.png"
            alt="ADS INNOVATION - You Imagine We Deliver"
            className={`${heights[size]} w-auto object-contain block drop-shadow-md`}
            loading="eager"
          />
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
