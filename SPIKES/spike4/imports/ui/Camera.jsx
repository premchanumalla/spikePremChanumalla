import React, { useRef, useState } from 'react';
 
export function Camera() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [streaming, setStreaming] = useState(false);
 
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' }
    });
    videoRef.current.srcObject = stream;
    setStreaming(true);
  };
 
  const takePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const base64 = canvas.toDataURL('image/jpeg');
    setPreview(base64);
    console.log('Base64:', base64.slice(0, 80) + '...');
  };
 
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Camera Spike</h1>
      <video ref={videoRef} autoPlay playsInline className="w-full max-w-md rounded-lg" />
      <canvas ref={canvasRef} className="hidden" />
      {!streaming ? (
        <button onClick={startCamera} className="bg-blue-500 text-white px-6 py-3 rounded-lg font-bold">
          Start Camera
        </button>
      ) : (
        <button onClick={takePhoto} className="bg-green-500 text-white px-6 py-3 rounded-lg font-bold">
          Take Photo
        </button>
      )}
      {preview && (
        <div className="w-full max-w-md">
          <h2 className="text-xl font-bold mb-2">Preview</h2>
          <img src={preview} className="w-full rounded-lg" alt="Captured" />
        </div>
      )}
    </div>
  );
}
