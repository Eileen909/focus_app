export default function ProgressCircle({ timeRemaining, sessionTime, className = "" }) {
  const getProgressPercentage = () => {
    if (timeRemaining === 0) return 0;
    return ((sessionTime * 60 - timeRemaining) / (sessionTime * 60)) * 100;
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`relative w-64 h-64 mx-auto mb-8 ${className}`}>
      <svg className="w-64 h-64 transform -rotate-90" viewBox="0 0 256 256">
        {/* Background circle */}
        <circle
          cx="128"
          cy="128"
          r="112"
          stroke="var(--color-border)"
          strokeWidth="8"
          fill="none"
        />
        {/* Progress circle */}
        <circle
          cx="128"
          cy="128"
          r="112"
          stroke="var(--color-accent)"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 112}`}
          strokeDashoffset={`${2 * Math.PI * 112 * (1 - getProgressPercentage() / 100)}`}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      
      {/* Time display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-4xl font-bold mb-2" style={{ color: 'var(--color-text-primary)' }}>
          {formatTime(timeRemaining)}
        </div>
      </div>
    </div>
  );
}
