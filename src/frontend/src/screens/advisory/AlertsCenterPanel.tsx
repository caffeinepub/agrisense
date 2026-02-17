import { Bell } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';
import AlertListItem from '../../components/AlertListItem';
import { useAgriQueries } from '../../hooks/useAgriQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function AlertsCenterPanel() {
  const { alerts, isLoadingAlerts } = useAgriQueries();

  const formatTimestamp = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const mapSeverity = (severity: string): 'safe' | 'attention' | 'critical' => {
    if (severity === 'critical' || severity === 'high') return 'critical';
    if (severity === 'medium') return 'attention';
    return 'safe';
  };

  // Sample alerts if none from backend
  const sampleAlerts = [
    {
      id: BigInt(1),
      alertTime: BigInt(Date.now() * 1000000),
      readingType: 'soilMoisture' as const,
      issueDetected: 'High fungal risk',
      recommendedAction: 'Apply preventive fungicide treatment in affected areas',
      severity: 'high' as const,
    },
    {
      id: BigInt(2),
      alertTime: BigInt(Date.now() * 1000000 - 3600000000000),
      readingType: 'temperature' as const,
      issueDetected: 'Heavy rain warning',
      recommendedAction: 'Ensure proper drainage and postpone irrigation',
      severity: 'medium' as const,
    },
    {
      id: BigInt(3),
      alertTime: BigInt(Date.now() * 1000000 - 7200000000000),
      readingType: 'humidity' as const,
      issueDetected: 'Ideal sowing window',
      recommendedAction: 'Favorable conditions for planting winter crops',
      severity: 'low' as const,
    },
  ];

  const displayAlerts = alerts.length > 0 ? alerts : sampleAlerts;

  return (
    <div className="space-y-4">
      <DashboardCard title="Active Alerts" icon={Bell}>
        {isLoadingAlerts ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ) : displayAlerts.length > 0 ? (
          <div className="space-y-3">
            {displayAlerts.map((alert) => (
              <AlertListItem
                key={alert.id.toString()}
                title={alert.issueDetected}
                description={alert.recommendedAction}
                timestamp={formatTimestamp(alert.alertTime)}
                severity={mapSeverity(alert.severity)}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No active alerts at this time
          </p>
        )}
      </DashboardCard>
    </div>
  );
}
