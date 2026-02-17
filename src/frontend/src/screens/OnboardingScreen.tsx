import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useFarmProfile } from '../hooks/useFarmProfile';
import { toast } from 'sonner';
import { Sprout } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { saveFarmProfile, isSaving } = useFarmProfile();
  const [formData, setFormData] = useState({
    farmId: '',
    location: '',
    soilType: '',
    cropTypes: '',
    irrigationSystem: '',
    areaSize: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.farmId || !formData.location || !formData.soilType) {
      toast.error('Please fill in all required fields');
      return;
    }

    const cropTypesArray = formData.cropTypes
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    await saveFarmProfile({
      farmId: formData.farmId,
      location: formData.location,
      soilType: formData.soilType,
      cropTypes: cropTypesArray.length > 0 ? cropTypesArray : ['General'],
      irrigationSystem: formData.irrigationSystem || 'Manual',
      areaSize: formData.areaSize ? BigInt(parseInt(formData.areaSize)) : BigInt(1),
      elevation: undefined,
      startTime: BigInt(Date.now() * 1000000),
    });

    toast.success('Farm profile created successfully!');
    onComplete();
  };

  const handleSkip = () => {
    // Create a minimal profile
    saveFarmProfile({
      farmId: 'My Farm',
      location: 'Not specified',
      soilType: 'Loamy',
      cropTypes: ['General'],
      irrigationSystem: 'Manual',
      areaSize: BigInt(1),
      elevation: undefined,
      startTime: BigInt(Date.now() * 1000000),
    });
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
            <Sprout className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Welcome to AgriSense
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Let's set up your farm profile to get started
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 space-y-4">
          <div>
            <Label htmlFor="farmId" className="text-gray-900 dark:text-gray-100">
              Farm Name *
            </Label>
            <Input
              id="farmId"
              value={formData.farmId}
              onChange={(e) => setFormData({ ...formData, farmId: e.target.value })}
              placeholder="e.g., Green Valley Farm"
              className="mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="location" className="text-gray-900 dark:text-gray-100">
              Location *
            </Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="e.g., Punjab, India"
              className="mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="soilType" className="text-gray-900 dark:text-gray-100">
              Soil Type *
            </Label>
            <Select value={formData.soilType} onValueChange={(value) => setFormData({ ...formData, soilType: value })}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select soil type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Sandy">Sandy</SelectItem>
                <SelectItem value="Loamy">Loamy</SelectItem>
                <SelectItem value="Clay">Clay</SelectItem>
                <SelectItem value="Silty">Silty</SelectItem>
                <SelectItem value="Peaty">Peaty</SelectItem>
                <SelectItem value="Chalky">Chalky</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="cropTypes" className="text-gray-900 dark:text-gray-100">
              Primary Crops
            </Label>
            <Input
              id="cropTypes"
              value={formData.cropTypes}
              onChange={(e) => setFormData({ ...formData, cropTypes: e.target.value })}
              placeholder="e.g., Wheat, Rice, Corn (comma-separated)"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="areaSize" className="text-gray-900 dark:text-gray-100">
              Land Size (hectares)
            </Label>
            <Input
              id="areaSize"
              type="number"
              value={formData.areaSize}
              onChange={(e) => setFormData({ ...formData, areaSize: e.target.value })}
              placeholder="e.g., 10"
              className="mt-1"
              min="0"
            />
          </div>

          <div>
            <Label htmlFor="irrigationSystem" className="text-gray-900 dark:text-gray-100">
              Irrigation Type
            </Label>
            <Select
              value={formData.irrigationSystem}
              onValueChange={(value) => setFormData({ ...formData, irrigationSystem: value })}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select irrigation type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Drip">Drip Irrigation</SelectItem>
                <SelectItem value="Sprinkler">Sprinkler</SelectItem>
                <SelectItem value="Flood">Flood Irrigation</SelectItem>
                <SelectItem value="Manual">Manual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleSkip}
              disabled={isSaving}
              className="flex-1"
            >
              Skip for Now
            </Button>
            <Button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {isSaving ? 'Creating...' : 'Create Profile'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
