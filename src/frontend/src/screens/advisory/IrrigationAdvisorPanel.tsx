import { Droplets, CheckCircle } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';
import AlertBadge from '../../components/AlertBadge';
import { useAgriQueries } from '../../hooks/useAgriQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function IrrigationAdvisorPanel() {
  const { sensors, weather, isLoadingSensors, isLoadingWeather } = useAgriQueries();

  const soilMoisture = sensors.find((s) => s.readingType === 'soilMoisture');
  const latestWeather = weather[0];

  const isLoading = isLoadingSensors || isLoadingWeather;

  // Determine irrigation recommendation
  const getRecommendation = () => {
    if (!soilMoisture) {
      return {
        message: 'Unable to determine irrigation needs',
        reason: 'Sensor data unavailable',
        severity: 'attention' as const,
      };
    }

    const moisture = Number(soilMoisture.value);
    const precipitation = latestWeather ? Number(latestWeather.precipitation) : 0;

    if (moisture > 60 || precipitation > 5) {
      return {
        message: 'Irrigation not required for the next 48 hours',
        reason: 'Soil moisture is adequate and recent rainfall detected',
        severity: 'safe' as const,
      };
    }

    if (moisture < 30) {
      return {
        message: 'Immediate irrigation recommended',
        reason: 'Soil moisture is critically low',
        severity: 'critical' as const,
      };
    }

    return {
      message: 'Light irrigation recommended within 24 hours',
      reason: 'Soil moisture is below optimal levels',
      severity: 'attention' as const,
    };
  };

  const recommendation = getRecommendation();

  return (
    <div className="space-y-4">
      <DashboardCard title="Irrigation Recommendation" icon={Droplets}>
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {recommendation.message}
                </h3>
                <AlertBadge severity={recommendation.severity}>
                  {recommendation.severity === 'safe'
                    ? 'Safe'
                    : recommendation.severity === 'attention'
                    ? 'Attention'
                    : 'Critical'}
                </AlertBadge>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{recommendation.reason}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Soil Moisture</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {soilMoisture ? `${Number(soilMoisture.value)}%` : 'N/A'}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Precipitation</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {latestWeather ? `${Number(latestWeather.precipitation)}mm` : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        )}
      </DashboardCard>

      <DashboardCard title="Best Practices" icon={CheckCircle}>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
            <span>Water early morning or late evening to minimize evaporation</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
            <span>Monitor soil moisture regularly for optimal water management</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
            <span>Adjust irrigation based on crop growth stage and weather forecast</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
            <span>Consider drip irrigation for water efficiency</span>
          </li>
        </ul>
      </DashboardCard>
    </div>
  );
}
