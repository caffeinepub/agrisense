import { useState } from 'react';
import { User, MapPin, Sprout, Droplets, Edit2, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DashboardCard from '../components/DashboardCard';
import { useFarmProfile } from '../hooks/useFarmProfile';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function ProfileScreen() {
  const { farmProfile, isLoading, saveFarmProfile, isSaving } = useFarmProfile();
  const { clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    farmId: '',
    location: '',
    soilType: '',
    cropTypes: '',
    irrigationSystem: '',
    areaSize: '',
  });

  const handleEdit = () => {
    if (farmProfile) {
      setFormData({
        farmId: farmProfile.farmId,
        location: farmProfile.location,
        soilType: farmProfile.soilType,
        cropTypes: farmProfile.cropTypes.join(', '),
        irrigationSystem: farmProfile.irrigationSystem,
        areaSize: farmProfile.areaSize.toString(),
      });
    }
    setIsEditing(true);
  };

  const handleSave = async () => {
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
      elevation: farmProfile?.elevation,
      startTime: farmProfile?.startTime || BigInt(Date.now() * 1000000),
    });

    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  if (isLoading) {
    return (
      <div className="p-4 space-y-4 max-w-4xl mx-auto">
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-700 dark:to-emerald-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{farmProfile?.farmId || 'My Farm'}</h1>
              <p className="opacity-90">{farmProfile?.location || 'Location not set'}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="bg-white/20 border-white/30 text-white hover:bg-white/30"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Farm Profile */}
      <DashboardCard
        title="Farm Profile"
        icon={Sprout}
        className="relative"
      >
        {!isEditing && (
          <Button
            onClick={handleEdit}
            variant="outline"
            size="sm"
            className="absolute top-4 right-4"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
        )}

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="farmId">Farm Name *</Label>
              <Input
                id="farmId"
                value={formData.farmId}
                onChange={(e) => setFormData({ ...formData, farmId: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="mt-1"
              />
            </div>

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
                  <SelectItem value="Peaty">Peaty</SelectItem>
                  <SelectItem value="Chalky">Chalky</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="cropTypes">Primary Crops</Label>
              <Input
                id="cropTypes"
                value={formData.cropTypes}
                onChange={(e) => setFormData({ ...formData, cropTypes: e.target.value })}
                placeholder="e.g., Wheat, Rice, Corn"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="areaSize">Land Size (hectares)</Label>
              <Input
                id="areaSize"
                type="number"
                value={formData.areaSize}
                onChange={(e) => setFormData({ ...formData, areaSize: e.target.value })}
                className="mt-1"
                min="0"
              />
            </div>

            <div>
              <Label htmlFor="irrigationSystem">Irrigation Type</Label>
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
                onClick={() => setIsEditing(false)}
                variant="outline"
                disabled={isSaving}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Soil Type</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {farmProfile?.soilType || 'Not set'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Land Size</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {farmProfile?.areaSize ? `${farmProfile.areaSize.toString()} ha` : 'Not set'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Irrigation</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {farmProfile?.irrigationSystem || 'Not set'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Primary Crops</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {farmProfile?.cropTypes.join(', ') || 'Not set'}
                </p>
              </div>
            </div>
          </div>
        )}
      </DashboardCard>

      {/* Footer */}
      <div className="text-center text-sm text-gray-600 dark:text-gray-400 py-4">
        <p>
          Built with ❤️ using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              window.location.hostname
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 dark:text-green-400 hover:underline"
          >
            caffeine.ai
          </a>
        </p>
        <p className="mt-1">© {new Date().getFullYear()} AgriSense. All rights reserved.</p>
      </div>
    </div>
  );
}
