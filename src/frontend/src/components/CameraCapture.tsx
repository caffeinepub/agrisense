import { useCamera } from '../camera/useCamera';
import { Button } from '@/components/ui/button';
import { Camera, SwitchCamera, X } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

export default function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const {
    isActive,
    isSupported,
    error,
    isLoading,
    currentFacingMode,
    startCamera,
    stopCamera,
    capturePhoto,
    switchCamera,
    videoRef,
    canvasRef,
  } = useCamera({
    facingMode: 'environment',
    quality: 0.9,
  });

  const handleCapture = async () => {
    const file = await capturePhoto();
    if (file) {
      onCapture(file);
      stopCamera();
    }
  };

  const handleClose = () => {
    stopCamera();
    onClose();
  };

  const handleSwitchCamera = () => {
    switchCamera();
  };

  if (isSupported === false) {
    return (
      <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full">
          <Alert variant="destructive">
            <AlertDescription>
              Camera is not supported on this device or browser.
            </AlertDescription>
          </Alert>
          <Button onClick={onClose} className="w-full mt-4">
            Close
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-sm p-4 flex items-center justify-between">
        <h2 className="text-white font-semibold text-lg">Capture Crop Image</h2>
        <Button
          onClick={handleClose}
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20"
        >
          <X className="w-6 h-6" />
        </Button>
      </div>

      {/* Camera Preview */}
      <div className="flex-1 relative bg-black flex items-center justify-center">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-contain"
          style={{ minHeight: '300px' }}
        />
        <canvas ref={canvasRef} className="hidden" />

        {error && (
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <Alert variant="destructive" className="max-w-md">
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-black/50 backdrop-blur-sm p-6 flex items-center justify-center gap-4">
        {!isActive ? (
          <Button
            onClick={startCamera}
            disabled={isLoading}
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8"
          >
            {isLoading ? 'Starting...' : 'Start Camera'}
          </Button>
        ) : (
          <>
            <Button
              onClick={handleSwitchCamera}
              disabled={isLoading}
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <SwitchCamera className="w-6 h-6" />
            </Button>
            <Button
              onClick={handleCapture}
              disabled={!isActive || isLoading}
              size="icon"
              className="w-16 h-16 rounded-full bg-white hover:bg-gray-100"
            >
              <Camera className="w-8 h-8 text-gray-900" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
