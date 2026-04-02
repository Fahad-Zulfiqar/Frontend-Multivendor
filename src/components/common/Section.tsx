// components/common/Section.tsx
import React, { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  py?: string;
  px?: string;
  bgGradient?: string;
}

const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  py = "py-8",
  px = "px-4 lg:px-8",
  bgGradient,
}) => {
  return (
    <div
      className={`${py} ${px} ${className}`}
      style={bgGradient ? { background: bgGradient } : undefined}
    >
      {children}
    </div>
  );
};

export default Section;
