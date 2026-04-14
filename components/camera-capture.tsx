'use client'

import { useRef, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Camera, RotateCcw, Check, Image as ImageIcon } from 'lucide-react'

interface CameraCaptureProps {
  onCapture: (imageData: string) => void
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isCameraActive, setIsCameraActive] = useState(false)

  const startCamera = useCallback(async () => {
    try {
      setError(null)
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        setStream(mediaStream)
        setIsCameraActive(true)
      }
    } catch {
      setError("Kameraga ruxsat berilmadi. Iltimos, brauzer sozlamalarini tekshiring.")
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
      setIsCameraActive(false)
    }
  }, [stream])

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')

      if (context) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        context.drawImage(video, 0, 0)
        
        const imageData = canvas.toDataURL('image/jpeg', 0.8)
        setCapturedImage(imageData)
        stopCamera()
      }
    }
  }, [stopCamera])

  const retakePhoto = useCallback(() => {
    setCapturedImage(null)
    startCamera()
  }, [startCamera])

  const confirmPhoto = useCallback(() => {
    if (capturedImage) {
      onCapture(capturedImage)
    }
  }, [capturedImage, onCapture])

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageData = event.target?.result as string
        setCapturedImage(imageData)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas ref={canvasRef} className="hidden" />
      <input 
        type="file" 
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        onChange={handleFileUpload}
      />

      {error && (
        <div className="w-full p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive text-sm text-center">
          {error}
        </div>
      )}

      {!isCameraActive && !capturedImage && (
        <div className="w-full aspect-[4/3] bg-card border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-4">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
            <Camera className="w-10 h-10 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-center px-4">
            O&apos;quvchi javobini rasmga oling yoki galereyadan yuklang
          </p>
          <div className="flex gap-3">
            <Button onClick={startCamera} className="bg-primary text-primary-foreground">
              <Camera className="w-4 h-4 mr-2" />
              Kamerani ochish
            </Button>
            <Button 
              variant="outline" 
              onClick={() => fileInputRef.current?.click()}
              className="border-border text-foreground"
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Galereyadan
            </Button>
          </div>
        </div>
      )}

      {isCameraActive && (
        <div className="w-full relative">
          <video 
            ref={videoRef}
            autoPlay 
            playsInline 
            className="w-full aspect-[4/3] bg-black rounded-2xl object-cover"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
            <Button 
              onClick={capturePhoto}
              size="lg"
              className="w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-lg"
            >
              <Camera className="w-8 h-8" />
            </Button>
          </div>
        </div>
      )}

      {capturedImage && (
        <div className="w-full">
          <img 
            src={capturedImage} 
            alt="Olingan rasm" 
            className="w-full aspect-[4/3] object-contain bg-black rounded-2xl"
          />
          <div className="flex gap-3 mt-4 justify-center">
            <Button 
              variant="outline" 
              onClick={retakePhoto}
              className="border-border text-foreground"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Qayta olish
            </Button>
            <Button 
              onClick={confirmPhoto}
              className="bg-accent text-accent-foreground"
            >
              <Check className="w-4 h-4 mr-2" />
              Tekshirishni boshlash
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
