import { Badge } from '@/components/ui/badge';

type Severity = 'safe' | 'attention' | 'critical';

interface AlertBadgeProps {
  severity: Severity;
  children: React.ReactNode;
}

export default function AlertBadge({ severity, children }: AlertBadgeProps) {
  const variants = {
    safe: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-300 dark:border-green-700',
    attention: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-300 dark:border-orange-700',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-300 dark:border-red-700',
  };

  return (
    <Badge variant="outline" className={`${variants[severity]} font-medium`}>
      {children}
    </Badge>
  );
}
