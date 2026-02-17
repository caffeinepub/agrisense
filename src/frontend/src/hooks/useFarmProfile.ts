import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import { FarmProfile, UserProfile } from '../backend';
import { toast } from 'sonner';

export function useFarmProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const profileQuery = useQuery<FarmProfile | null>({
    queryKey: ['farmProfile'],
    queryFn: async () => {
      if (!actor) return null;
      return await actor.getFarmProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  const saveMutation = useMutation({
    mutationFn: async (profile: Omit<FarmProfile, 'userId'>) => {
      if (!actor) throw new Error('Actor not available');
      if (!identity) throw new Error('Identity not available');
      
      // First save as UserProfile
      const userProfile: UserProfile = {
        farmId: profile.farmId,
        location: profile.location,
        soilType: profile.soilType,
        cropTypes: profile.cropTypes,
        irrigationSystem: profile.irrigationSystem,
        areaSize: profile.areaSize,
        elevation: profile.elevation,
        startTime: profile.startTime,
      };
      await actor.saveCallerUserProfile(userProfile);
      
      // Then create FarmProfile (backend will set userId)
      const farmProfile: FarmProfile = {
        ...profile,
        userId: identity.getPrincipal(),
      };
      return await actor.createFarmProfile(farmProfile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['farmProfile'] });
    },
    onError: (error) => {
      toast.error('Failed to save farm profile');
      console.error(error);
    },
  });

  return {
    farmProfile: profileQuery.data,
    hasProfile: profileQuery.data !== null,
    isLoading: actorFetching || profileQuery.isLoading,
    isFetched: !!actor && profileQuery.isFetched,
    saveFarmProfile: saveMutation.mutate,
    isSaving: saveMutation.isPending,
  };
}
