import React from "react";

interface TechBadgeProps {
  label: string;
}

const TechBadge: React.FC<TechBadgeProps> = ({ label }) => {
  return (
    <span className="bg-blue-900/40 text-blue-300 text-sm px-3 py-1 rounded-md">
      {label}
    </span>
  );
};

export default TechBadge;
