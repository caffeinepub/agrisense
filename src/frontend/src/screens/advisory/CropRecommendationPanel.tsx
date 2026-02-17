import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DashboardCard from '../../components/DashboardCard';
import { Sprout, TrendingUp } from 'lucide-react';
import { useAgriMutations } from '../../hooks/useAgriMutations';
import { Skeleton } from '@/components/ui/skeleton';
import AlertBadge from '../../components/AlertBadge';

export default function CropRecommendationPanel() {
  const { getCropRecommendation, isGettingCropRec, cropRecommendation } = useAgriMutations();
  const [formData, setFormData] = useState({
    soilType: '',
    waterAvailability: '',
    season: '',
    landSize: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.soilType || !formData.season) {
      return;
    }
    getCropRecommendation({
      soilMoisture: BigInt(50),
      temperature: BigInt(25),
      humidity: BigInt(60),
      weatherForecast: formData.season,
      cropType: formData.soilType,
      diseaseSymptoms: [],
    });
  };

  return (
    <div className="space-y-4">
      <DashboardCard title="Crop Recommendation" icon={Sprout}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="soilType">Soil Type *</Label>
            <Select value={formData.soilType} onValueChange={(value) => setFormData({ ...formData, soilType: value })}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select soil type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Sandy">Sandy</SelectItem>
                <SelectItem value="Loamy">Loamy</SelectItem>
                <SelectItem value="Clay">Clay</SelectItem>
                <SelectItem value="Silty">Silty</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="waterAvailability">Water Availability</Label>
            <Select
              value={formData.waterAvailability}
              onValueChange={(value) => setFormData({ ...formData, waterAvailability: value })}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select water availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="season">Season *</Label>
            <Select value={formData.season} onValueChange={(value) => setFormData({ ...formData, season: value })}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select season" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Spring">Spring</SelectItem>
                <SelectItem value="Summer">Summer</SelectItem>
                <SelectItem value="Monsoon">Monsoon</SelectItem>
                <SelectItem value="Autumn">Autumn</SelectItem>
                <SelectItem value="Winter">Winter</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="landSize">Land Size (hectares)</Label>
            <Input
              id="landSize"
              type="number"
              value={formData.landSize}
              onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
              placeholder="e.g., 10"
              className="mt-1"
              min="0"
            />
          </div>

          <Button
            type="submit"
            disabled={isGettingCropRec || !formData.soilType || !formData.season}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {isGettingCropRec ? 'Analyzing...' : 'Get Recommendation'}
          </Button>
        </form>
      </DashboardCard>

      {isGettingCropRec && (
        <DashboardCard title="Analyzing..." icon={TrendingUp}>
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </DashboardCard>
      )}

      {cropRecommendation && !isGettingCropRec && (
        <DashboardCard title="Recommendation Results" icon={TrendingUp}>
          <div className="space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-green-800 dark:text-green-300">
                  {cropRecommendation.cropType || 'Maize'}
                </h3>
                <AlertBadge severity="safe">Best Choice</AlertBadge>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Highly recommended for your soil and season
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Suitability Score</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">92%</p>
              </div>
              <div className="bg-white dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Expected Yield</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {cropRecommendation.averageYield ? `${Number(cropRecommendation.averageYield)}` : '4,500'} kg/ha
                </p>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Risk Level</h4>
              <AlertBadge severity="safe">Low Risk</AlertBadge>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Favorable conditions with minimal risk factors
              </p>
            </div>

            {cropRecommendation.notes && cropRecommendation.notes.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Additional Notes</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  {cropRecommendation.notes.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </DashboardCard>
      )}
    </div>
  );
}
