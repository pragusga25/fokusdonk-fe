import { Star } from "lucide-react";

interface XPDisplayProps {
  xp: number;
  showAnimation?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const XPDisplay = ({ 
  xp, 
  showAnimation = false, 
  size = "md",
  className = "" 
}: XPDisplayProps) => {
  const sizeClasses = {
    sm: "text-sm p-1",
    md: "text-base p-2", 
    lg: "text-xl p-3"
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5"
  };

  return (
    <div 
      className={`
        inline-flex items-center gap-1 bg-gradient-xp rounded-full font-bold text-xp-foreground shadow-button
        ${sizeClasses[size]} 
        ${showAnimation ? 'xp-bounce' : ''} 
        ${className}
      `}
    >
      <Star className={`${iconSizes[size]} fill-current`} />
      <span>{xp.toLocaleString()}</span>
    </div>
  );
};