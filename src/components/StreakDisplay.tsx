import { Flame } from "lucide-react";

interface StreakDisplayProps {
  current: number;
  best: number;
  showBest?: boolean;
  className?: string;
}

export const StreakDisplay = ({ 
  current, 
  best, 
  showBest = false,
  className = "" 
}: StreakDisplayProps) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1 text-accent">
        <Flame className={`w-5 h-5 fill-current ${current > 0 ? 'streak-fire' : ''}`} />
        <span className="font-bold text-lg">{current}</span>
      </div>
      {showBest && (
        <div className="text-muted-foreground text-sm">
          Best: {best}
        </div>
      )}
    </div>
  );
};