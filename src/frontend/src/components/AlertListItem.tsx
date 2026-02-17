import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import AlertBadge from './AlertBadge';

type Severity = 'safe' | 'attention' | 'critical';

interface AlertListItemProps {
  title: string;
  description: string;
  timestamp: string;
  severity: Severity;
}

export default function AlertListItem({ title, description, timestamp, severity }: AlertListItemProps) {
  const icons = {
    safe: CheckCircle,
    attention: AlertTriangle,
    critical: AlertCircle,
  };

  const iconColors = {
    safe: 'text-green-600 dark:text-green-400',
    attention: 'text-orange-600 dark:text-orange-400',
    critical: 'text-red-600 dark:text-red-400',
  };

  const Icon = icons[severity];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${iconColors[severity]}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            <AlertBadge severity={severity}>
              {severity === 'safe' ? 'Safe' : severity === 'attention' ? 'Attention' : 'Critical'}
            </AlertBadge>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{description}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500">{timestamp}</p>
        </div>
      </div>
    </div>
  );
}
