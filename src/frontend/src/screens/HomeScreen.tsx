import { Droplets, Thermometer, Cloud, AlertCircle, Sprout, TrendingUp } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import AlertBadge from '../components/AlertBadge';
import { useAgriQueries } from '../hooks/useAgriQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomeScreen() {
  const { sensors, weather, alerts, isLoadingSensors, isLoadingWeather, isLoadingAlerts } = useAgriQueries();

  const soilMoisture = sensors.find((s) => s.readingType === 'soilMoisture');
  const temperature = sensors.find((s) => s.readingType === 'temperature');
  const humidity = sensors.find((s) => s.readingType === 'humidity');

  const latestWeather = weather[0];
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical' || a.severity === 'high');

  // Calculate Farm Health Score
  const calculateHealthScore = () => {
    let score = 100;
    if (soilMoisture && Number(soilMoisture.value) < 30) score -= 20;
    if (temperature && Number(temperature.value) > 35) score -= 15;
    if (criticalAlerts.length > 0) score -= criticalAlerts.length * 10;
    return Math.max(0, score);
  };

  const healthScore = calculateHealthScore();
  const healthStatus: 'safe' | 'attention' | 'critical' =
    healthScore >= 80 ? 'safe' : healthScore >= 60 ? 'attention' : 'critical';

  return (
    <div className="p-4 space-y-4 max-w-4xl mx-auto">
      {/* Farm Health Score */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-700 dark:to-emerald-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold opacity-90">Farm Health Score</h2>
            <p className="text-3xl font-bold mt-1">{healthScore}%</p>
          </div>
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
            <TrendingUp className="w-10 h-10" />
          </div>
        </div>
        <AlertBadge severity={healthStatus}>
          {healthStatus === 'safe' ? 'Excellent' : healthStatus === 'attention' ? 'Good' : 'Needs Attention'}
        </AlertBadge>
      </div>

      {/* Sensor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DashboardCard title="Soil Moisture" icon={Droplets}>
          {isLoadingSensors ? (
            <Skeleton className="h-16 w-full" />
          ) : soilMoisture ? (
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {Number(soilMoisture.value)}%
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {Number(soilMoisture.value) < 30
                  ? 'Low - Consider irrigation'
                  : Number(soilMoisture.value) > 70
                  ? 'High - Good moisture'
                  : 'Optimal level'}
              </p>
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">No data available</p>
          )}
        </DashboardCard>

        <DashboardCard title="Temperature" icon={Thermometer}>
          {isLoadingSensors ? (
            <Skeleton className="h-16 w-full" />
          ) : temperature ? (
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {Number(temperature.value)}°C
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Humidity: {humidity ? `${Number(humidity.value)}%` : 'N/A'}
              </p>
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">No data available</p>
          )}
        </DashboardCard>
      </div>

      {/* Weather Forecast */}
      <DashboardCard title="Weather Forecast" icon={Cloud}>
        {isLoadingWeather ? (
          <Skeleton className="h-20 w-full" />
        ) : latestWeather ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Temperature</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                {Number(latestWeather.temperature)}°C
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Humidity</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                {Number(latestWeather.humidity)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Precipitation</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                {Number(latestWeather.precipitation)}mm
              </span>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No forecast available</p>
        )}
      </DashboardCard>

      {/* Alerts */}
      <DashboardCard title="Active Alerts" icon={AlertCircle}>
        {isLoadingAlerts ? (
          <Skeleton className="h-20 w-full" />
        ) : alerts.length > 0 ? (
          <div className="space-y-2">
            {alerts.slice(0, 3).map((alert) => (
              <div
                key={alert.id.toString()}
                className="flex items-start gap-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
              >
                <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {alert.issueDetected}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                    {alert.recommendedAction}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No active alerts</p>
        )}
      </DashboardCard>

      {/* Recommended Crop */}
      <DashboardCard title="Recommended Crop" icon={Sprout}>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <p className="text-xl font-bold text-green-800 dark:text-green-300 mb-1">Maize</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Based on current soil and weather conditions, maize is highly recommended for this season.
          </p>
          <div className="mt-3 flex items-center gap-4 text-sm">
            <div>
              <span className="text-gray-600 dark:text-gray-400">Suitability: </span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">92%</span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Expected Yield: </span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">4,500 kg/ha</span>
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}
