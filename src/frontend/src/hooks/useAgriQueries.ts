import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { SensorReading, WeatherReading, Alert } from '../backend';
import { getFromCache, saveToCache } from '../utils/localCache';
import { useConnectivity } from './useConnectivity';

export function useAgriQueries() {
  const { actor, isFetching: actorFetching } = useActor();
  const { isOnline, updateLastSync } = useConnectivity();

  // Sensors query with polling
  const sensorsQuery = useQuery<SensorReading[]>({
    queryKey: ['sensors'],
    queryFn: async () => {
      if (!actor) return getFromCache<SensorReading[]>('sensors') || [];
      const data = await actor.getCurrentSensors();
      saveToCache('sensors', data);
      updateLastSync();
      return data;
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: isOnline ? 30000 : false, // Poll every 30s when online
    initialData: () => {
      const cached = getFromCache<SensorReading[]>('sensors');
      return cached || undefined;
    },
  });

  // Weather query
  const weatherQuery = useQuery<WeatherReading[]>({
    queryKey: ['weather'],
    queryFn: async () => {
      if (!actor) return getFromCache<WeatherReading[]>('weather') || [];
      const data = await actor.getWeatherForecast();
      saveToCache('weather', data);
      updateLastSync();
      return data;
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: isOnline ? 300000 : false, // Poll every 5min when online
    initialData: () => {
      const cached = getFromCache<WeatherReading[]>('weather');
      return cached || undefined;
    },
  });

  // Alerts query
  const alertsQuery = useQuery<Alert[]>({
    queryKey: ['alerts'],
    queryFn: async () => {
      if (!actor) return getFromCache<Alert[]>('alerts') || [];
      const data = await actor.getCurrentAlerts();
      saveToCache('alerts', data);
      updateLastSync();
      return data;
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: isOnline ? 60000 : false, // Poll every 1min when online
    initialData: () => {
      const cached = getFromCache<Alert[]>('alerts');
      return cached || undefined;
    },
  });

  return {
    sensors: sensorsQuery.data || [],
    weather: weatherQuery.data || [],
    alerts: alertsQuery.data || [],
    isLoadingSensors: sensorsQuery.isLoading,
    isLoadingWeather: weatherQuery.isLoading,
    isLoadingAlerts: alertsQuery.isLoading,
    lastFetchTime: sensorsQuery.dataUpdatedAt,
  };
}
