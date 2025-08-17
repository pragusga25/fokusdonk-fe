interface ProgressBarProps {
  progress: number; // 0-1
  className?: string;
  showLabel?: boolean;
  animated?: boolean;
  label: string;
}

export const ProgressBar = ({
  progress,
  className = '',
  showLabel = false,
  animated = true,
  label,
}: ProgressBarProps) => {
  const percentage = Math.round(progress * 100);

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-1">
        {showLabel && (
          <span className="text-sm font-medium text-muted-foreground">
            {label}
          </span>
        )}
        {showLabel && (
          <span className="text-sm font-medium text-muted-foreground">
            {percentage}%
          </span>
        )}
      </div>
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
        <div
          className={`h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out ${
            animated ? 'progress-fill' : ''
          }`}
          style={{
            width: `${percentage}%`,
            transformOrigin: 'left center',
          }}
        />
      </div>
    </div>
  );
};
