interface MetricProgressProps {
  label: string;
  value: number;
  max: number;
  unit: string;
  status: 'safe' | 'attention' | 'critical';
}

export default function MetricProgress({ label, value, max, unit, status }: MetricProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);
  
  const statusColors = {
    safe: 'bg-green-500',
    attention: 'bg-orange-500',
    critical: 'bg-red-500',
  };

  const statusBgColors = {
    safe: 'bg-green-100 dark:bg-green-900/30',
    attention: 'bg-orange-100 dark:bg-orange-900/30',
    critical: 'bg-red-100 dark:bg-red-900/30',
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
        <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {value}{unit}
        </span>
      </div>
      <div className={`h-3 rounded-full overflow-hidden ${statusBgColors[status]}`}>
        <div
          className={`h-full transition-all duration-500 ${statusColors[status]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
