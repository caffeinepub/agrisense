import { Activity, Droplets, Thermometer, Wind, Clock } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import MetricProgress from '../components/MetricProgress';
import { useAgriQueries } from '../hooks/useAgriQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function MonitorScreen() {
  const { sensors, isLoadingSensors, lastFetchTime } = useAgriQueries();

  const soilMoisture = sensors.find((s) => s.readingType === 'soilMoisture');
  const temperature = sensors.find((s) => s.readingType === 'temperature');
  const humidity = sensors.find((s) => s.readingType === 'humidity');

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const getSensorStatus = (type: string, value: number): 'safe' | 'attention' | 'critical' => {
    if (type === 'soilMoisture') {
      if (value < 30) return 'critical';
      if (value < 50) return 'attention';
      return 'safe';
    }
    if (type === 'temperature') {
      if (value > 35) return 'critical';
      if (value > 30) return 'attention';
      return 'safe';
    }
    if (type === 'humidity') {
      if (value < 40 || value > 80) return 'attention';
      return 'safe';
    }
    return 'safe';
  };

  return (
    <div className="p-4 space-y-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 border border-green-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Activity className="w-6 h-6 text-green-600 dark:text-green-400" />
            Live Farm Monitor
          </h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Clock className="w-4 h-4" />
          <span>Last updated: {lastFetchTime ? formatTimestamp(lastFetchTime) : 'Never'}</span>
        </div>
      </div>

      {/* Sensor Readings */}
      {isLoadingSensors ? (
        <div className="space-y-4">
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      ) : (
        <div className="space-y-4">
          {/* Soil Moisture */}
          <DashboardCard title="Soil Moisture" icon={Droplets}>
            {soilMoisture ? (
              <MetricProgress
                label="Current Level"
                value={Number(soilMoisture.value)}
                max={100}
                unit="%"
                status={getSensorStatus('soilMoisture', Number(soilMoisture.value))}
              />
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No data available</p>
            )}
          </DashboardCard>

          {/* Temperature */}
          <DashboardCard title="Temperature" icon={Thermometer}>
            {temperature ? (
              <MetricProgress
                label="Current Temperature"
                value={Number(temperature.value)}
                max={50}
                unit="°C"
                status={getSensorStatus('temperature', Number(temperature.value))}
              />
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No data available</p>
            )}
          </DashboardCard>

          {/* Humidity */}
          <DashboardCard title="Humidity" icon={Wind}>
            {humidity ? (
              <MetricProgress
                label="Current Humidity"
                value={Number(humidity.value)}
                max={100}
                unit="%"
                status={getSensorStatus('humidity', Number(humidity.value))}
              />
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No data available</p>
            )}
          </DashboardCard>
        </div>
      )}

      {/* Status Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">System Status</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-gray-600 dark:text-gray-400">Active Sensors:</span>
            <span className="ml-2 font-semibold text-gray-900 dark:text-gray-100">{sensors.length}</span>
          </div>
          <div>
            <span className="text-gray-600 dark:text-gray-400">Status:</span>
            <span className="ml-2 font-semibold text-green-600 dark:text-green-400">Online</span>
          </div>
        </div>
      </div>
    </div>
  );
}
