import { Cloud, Droplets, Wind, Sun, AlertTriangle } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';
import AlertBadge from '../../components/AlertBadge';
import { useAgriQueries } from '../../hooks/useAgriQueries';
import { Skeleton } from '@/components/ui/skeleton';

type AdviceItem = {
  title: string;
  description: string;
  severity: 'safe' | 'attention' | 'critical';
};

export default function WeatherIntelligencePanel() {
  const { weather, isLoadingWeather } = useAgriQueries();

  const getDayName = (daysFromNow: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getWeatherCondition = (temp: number, precip: number) => {
    if (precip > 10) return { label: 'Heavy Rain', icon: Droplets, severity: 'attention' as const };
    if (precip > 5) return { label: 'Rain', icon: Cloud, severity: 'safe' as const };
    if (temp > 35) return { label: 'Hot', icon: Sun, severity: 'attention' as const };
    return { label: 'Clear', icon: Sun, severity: 'safe' as const };
  };

  const getActionableAdvice = (): AdviceItem[] => {
    const extremeWeather = weather.filter(
      (w) => Number(w.temperature) > 35 || Number(w.precipitation) > 10
    );

    const advice: AdviceItem[] = [];

    if (extremeWeather.some((w) => Number(w.precipitation) > 10)) {
      advice.push({
        title: 'Heavy Rain Warning',
        description: 'Postpone irrigation and ensure proper drainage to prevent waterlogging',
        severity: 'attention',
      });
    }

    if (extremeWeather.some((w) => Number(w.temperature) > 35)) {
      advice.push({
        title: 'Heat Advisory',
        description: 'Increase irrigation frequency and consider shade nets for sensitive crops',
        severity: 'attention',
      });
    }

    if (advice.length === 0) {
      advice.push({
        title: 'Favorable Conditions',
        description: 'Weather conditions are optimal for regular farm operations',
        severity: 'safe',
      });
    }

    return advice;
  };

  const actionableAdvice = getActionableAdvice();

  return (
    <div className="space-y-4">
      <DashboardCard title="7-Day Forecast" icon={Cloud}>
        {isLoadingWeather ? (
          <div className="space-y-3">
            {[...Array(7)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : weather.length > 0 ? (
          <div className="space-y-2">
            {weather.slice(0, 7).map((day, idx) => {
              const condition = getWeatherCondition(Number(day.temperature), Number(day.precipitation));
              const Icon = condition.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{getDayName(idx)}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{condition.label}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {Number(day.temperature)}°C
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {Number(day.precipitation)}mm
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No forecast data available</p>
        )}
      </DashboardCard>

      <DashboardCard title="Actionable Advice" icon={AlertTriangle}>
        <div className="space-y-3">
          {actionableAdvice.map((advice, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{advice.title}</h3>
                <AlertBadge severity={advice.severity}>
                  {advice.severity === 'safe' ? 'Safe' : 'Attention'}
                </AlertBadge>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{advice.description}</p>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
}
