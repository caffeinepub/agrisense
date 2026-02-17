import { useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';
import { AdvisoryInput, Recommendation, DiseaseScan } from '../backend';
import { toast } from 'sonner';

export function useAgriMutations() {
  const { actor } = useActor();

  const cropRecommendationMutation = useMutation({
    mutationFn: async (params: AdvisoryInput) => {
      if (!actor) throw new Error('Actor not available');
      return await actor.generateCropSelectionRecommendation(params);
    },
    onError: (error) => {
      toast.error('Failed to get crop recommendation');
      console.error(error);
    },
  });

  const irrigationRecommendationMutation = useMutation({
    mutationFn: async (params: AdvisoryInput) => {
      if (!actor) throw new Error('Actor not available');
      return await actor.generateIrrigationRecommendation(params);
    },
    onError: (error) => {
      toast.error('Failed to get irrigation recommendation');
      console.error(error);
    },
  });

  const diseaseAnalysisMutation = useMutation({
    mutationFn: async (file: File) => {
      if (!actor) throw new Error('Actor not available');
      // For now, we'll use mock symptoms since we can't process the image
      const params: AdvisoryInput = {
        soilMoisture: BigInt(50),
        temperature: BigInt(25),
        humidity: BigInt(60),
        weatherForecast: 'Clear',
        cropType: 'General',
        diseaseSymptoms: ['Leaf discoloration', 'Spots on leaves'],
      };
      return await actor.analyzeDisease(params);
    },
    onError: (error) => {
      toast.error('Failed to analyze disease');
      console.error(error);
    },
  });

  return {
    getCropRecommendation: cropRecommendationMutation.mutate,
    isGettingCropRec: cropRecommendationMutation.isPending,
    cropRecommendation: cropRecommendationMutation.data,

    getIrrigationRecommendation: irrigationRecommendationMutation.mutate,
    isGettingIrrigationRec: irrigationRecommendationMutation.isPending,
    irrigationRecommendation: irrigationRecommendationMutation.data,

    analyzeDisease: diseaseAnalysisMutation.mutate,
    isAnalyzing: diseaseAnalysisMutation.isPending,
    analysisResult: diseaseAnalysisMutation.data,
  };
}
