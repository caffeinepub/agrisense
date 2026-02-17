import { useConnectivity } from '../hooks/useConnectivity';
import { Wifi, WifiOff, Clock } from 'lucide-react';

export default function OfflineIndicator() {
  const { isOnline, lastSyncTime } = useConnectivity();

  const formatLastSync = (timestamp: number | null) => {
    if (!timestamp) return 'Never';
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      {isOnline ? (
        <>
          <Wifi className="w-4 h-4 text-green-600 dark:text-green-400" />
          <span className="hidden sm:inline text-green-700 dark:text-green-300 font-medium">
            Online
          </span>
        </>
      ) : (
        <>
          <WifiOff className="w-4 h-4 text-orange-600 dark:text-orange-400" />
          <span className="hidden sm:inline text-orange-700 dark:text-orange-300 font-medium">
            Offline
          </span>
        </>
      )}
      <div className="hidden md:flex items-center gap-1 text-gray-600 dark:text-gray-400">
        <Clock className="w-3 h-3" />
        <span className="text-xs">{formatLastSync(lastSyncTime)}</span>
      </div>
    </div>
  );
}
