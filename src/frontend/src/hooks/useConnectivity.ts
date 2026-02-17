import { useState, useEffect } from 'react';

export function useConnectivity() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [lastSyncTime, setLastSyncTime] = useState<number | null>(() => {
    const stored = localStorage.getItem('lastSyncTime');
    return stored ? parseInt(stored) : null;
  });

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const updateLastSync = () => {
    const now = Date.now();
    setLastSyncTime(now);
    localStorage.setItem('lastSyncTime', now.toString());
  };

  return {
    isOnline,
    lastSyncTime,
    updateLastSync,
  };
}
