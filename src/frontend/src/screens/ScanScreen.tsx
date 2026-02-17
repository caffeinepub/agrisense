import { useState } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardCard from '../components/DashboardCard';
import CameraCapture from '../components/CameraCapture';
import { useAgriMutations } from '../hooks/useAgriMutations';
import { Skeleton } from '@/components/ui/skeleton';
import AlertBadge from '../components/AlertBadge';

export default function ScanScreen() {
  const [showCamera, setShowCamera] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { analyzeDisease, isAnalyzing, analysisResult } = useAgriMutations();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        analyzeDisease(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      setSelectedImage(event.target?.result as string);
      analyzeDisease(file);
    };
    reader.readAsDataURL(file);
    setShowCamera(false);
  };

  return (
    <div className="p-4 space-y-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 border border-green-200 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Disease Detection</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Upload or capture an image of your crop to detect diseases and get treatment recommendations.
        </p>
      </div>

      {/* Upload Options */}
      {!selectedImage && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            onClick={() => setShowCamera(true)}
            className="h-32 bg-green-600 hover:bg-green-700 flex flex-col gap-2"
          >
            <Camera className="w-8 h-8" />
            <span className="text-lg">Capture Photo</span>
          </Button>
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <div className="h-32 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex flex-col items-center justify-center gap-2 transition-colors">
              <Upload className="w-8 h-8" />
              <span className="text-lg">Upload Image</span>
            </div>
          </label>
        </div>
      )}

      {/* Selected Image */}
      {selectedImage && (
        <DashboardCard title="Captured Image" icon={Camera}>
          <img
            src={selectedImage}
            alt="Crop"
            className="w-full rounded-lg mb-4"
          />
          <Button
            onClick={() => {
              setSelectedImage(null);
            }}
            variant="outline"
            className="w-full"
          >
            Scan Another Image
          </Button>
        </DashboardCard>
      )}

      {/* Analysis Loading */}
      {isAnalyzing && (
        <DashboardCard title="Analyzing..." icon={AlertCircle}>
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </DashboardCard>
      )}

      {/* Analysis Results */}
      {analysisResult && !isAnalyzing && (
        <div className="space-y-4">
          <DashboardCard title="Detection Results" icon={CheckCircle}>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">Disease Detected</h3>
                  <AlertBadge severity={Number(analysisResult.confidenceLevel) > 80 ? 'attention' : 'safe'}>
                    {Number(analysisResult.confidenceLevel)}% Confidence
                  </AlertBadge>
                </div>
                <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
                  {analysisResult.detectedIssues[0] || 'No major issues detected'}
                </p>
              </div>

              {analysisResult.symptomsObserved.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Symptoms Observed</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                    {analysisResult.symptomsObserved.map((symptom, idx) => (
                      <li key={idx}>{symptom}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </DashboardCard>

          <DashboardCard title="Treatment Suggestions" icon={AlertCircle}>
            <ul className="space-y-2">
              {analysisResult.suggestedActions.map((action, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg"
                >
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{action}</span>
                </li>
              ))}
            </ul>
          </DashboardCard>

          <DashboardCard title="Preventive Measures" icon={AlertCircle}>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Monitor affected areas regularly for symptom progression</li>
                <li>• Maintain proper field hygiene and remove infected plant debris</li>
                <li>• Ensure adequate spacing between plants for air circulation</li>
                <li>• Apply preventive fungicides during high-risk periods</li>
              </ul>
            </div>
          </DashboardCard>
        </div>
      )}

      {/* Camera Modal */}
      {showCamera && (
        <CameraCapture
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}
    </div>
  );
}
