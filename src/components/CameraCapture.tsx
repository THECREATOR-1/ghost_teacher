import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, RefreshCw } from 'lucide-react';
import GlassCard from './GlassCard';

interface CameraCaptureProps {
  onCapture: (filename: string, thumbnail: string) => void;
}

export default function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState(false);

  const startCamera = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setActive(true);
    } catch {
      setError('Camera access denied. Please allow camera permissions.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setActive(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const capture = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);

    setFlash(true);
    setTimeout(() => setFlash(false), 200);

    onCapture(
      `Note_${new Date().toISOString().slice(0, 10)}_${Date.now().toString().slice(-4)}.jpg`,
      '📷'
    );
  };

  return (
    <GlassCard className="camera-container flex flex-col h-full">
      <div className="p-3 border-b border-white/10">
        <p className="text-white font-medium text-sm flex items-center gap-2">
          <Camera size={16} /> Camera Capture
        </p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {error && (
          <div className="text-center">
            <CameraOff size={40} className="text-[#ff5c7a] mx-auto mb-3" />
            <p className="text-white/60 text-sm mb-4">{error}</p>
            <button onClick={startCamera} className="camera-retry-btn">
              <RefreshCw size={16} />
              <span>Try Again</span>
            </button>
          </div>
        )}

        {!error && !active && (
          <div className="text-center">
            <Camera size={48} className="text-white/40 mx-auto mb-4" />
            <p className="text-white/60 text-sm mb-4">
              Snap a photo of handwritten notes
            </p>
            <button onClick={startCamera} className="camera-start-btn">
              <Camera size={18} />
              <span>Start Camera</span>
            </button>
          </div>
        )}

        {active && (
          <div className="w-full flex flex-col items-center">
            <div className="camera-preview-wrapper">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="camera-video"
              />
              {flash && <div className="camera-flash" />}
            </div>
            <button onClick={capture} className="shutter-btn mt-4">
              <span className="shutter-ring" />
              <span className="shutter-core" />
            </button>
            <button onClick={stopCamera} className="camera-stop-btn mt-3">
              <CameraOff size={16} />
              <span>Stop Camera</span>
            </button>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
