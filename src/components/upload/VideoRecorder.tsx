/**
 * VideoRecorder component - capture video from camera, preview, and save as a Video item.
 * Improvements:
 * - Robust MediaRecorder MIME fallback across browsers.
 * - Graceful fallback to device camera via file input capture when getUserMedia/MediaRecorder are unavailable.
 */
import React, { useEffect, useRef, useState } from 'react'
import { X, Camera, Circle, Square, RotateCw, Save, Music, Type, Video as VideoIcon, Smartphone } from 'lucide-react'
import type { User, Video } from '../../types'

/**
 * Props for VideoRecorder component
 */
interface VideoRecorderProps {
  /** Whether the recorder modal is open */
  isOpen: boolean
  /** Close handler */
  onClose: () => void
  /** Current logged in user (owner of recorded video) */
  currentUser: User
  /** Callback after successful save - returns constructed Video for storage */
  onSave: (video: Video) => void
}

/**
 * Helper to format duration in seconds to mm:ss
 */
const formatDuration = (seconds: number): string => {
  const mm = Math.floor(seconds / 60)
  const ss = Math.floor(seconds % 60)
  return `${mm.toString().padStart(2, '0')}:${ss.toString().padStart(2, '0')}`
}

/**
 * Capture the first frame of a video Blob and return a data URL thumbnail
 */
const captureThumbnailFromBlob = async (blob: Blob): Promise<string> => {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob)
    const video = document.createElement('video')
    video.src = url
    video.muted = true
    video.playsInline = true
    video.currentTime = 0

    const cleanUp = () => {
      URL.revokeObjectURL(url)
    }

    const capture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth || 720
      canvas.height = video.videoHeight || 1280
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
        cleanUp()
        resolve(dataUrl)
      } else {
        cleanUp()
        resolve('')
      }
    }

    video.addEventListener('loadeddata', () => {
      // Seek a small offset then capture
      if (video.readyState >= 2) {
        try {
          video.currentTime = 0.1
        } catch {
          capture()
          return
        }
      }
    })
    video.addEventListener('seeked', capture)
    // Fallback if seek doesn't fire
    window.setTimeout(capture, 1200)
  })
}

/**
 * Select a supported MediaRecorder mime type for the current browser.
 */
const getSupportedMimeType = (): string | undefined => {
  const candidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
    // Note: many browsers do not support mp4 in MediaRecorder; keep last as a rare fallback.
    'video/mp4'
  ]
  // @ts-ignore - isTypeSupported exists in browsers that implement MediaRecorder
  const isTypeSupported = (window as any).MediaRecorder?.isTypeSupported
  if (!isTypeSupported) return undefined
  return candidates.find((t) => isTypeSupported(t))
}

const VideoRecorder: React.FC<VideoRecorderProps> = ({ isOpen, onClose, currentUser, onSave }) => {
  // Media
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  // UI state
  const [isRecording, setIsRecording] = useState(false)
  const [isPreview, setIsPreview] = useState(false)
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null)
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [description, setDescription] = useState('')
  const [music, setMusic] = useState('Recorded Audio')
  const [error, setError] = useState<string | null>(null)
  const [cameraReady, setCameraReady] = useState(false)

  // Refs for file capture fallback
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Simple timer for recording duration
  useEffect(() => {
    let timer: number | undefined
    if (isRecording) {
      const started = Date.now()
      timer = window.setInterval(() => {
        setElapsed(Math.floor((Date.now() - started) / 1000))
      }, 250)
    }
    return () => {
      if (timer) window.clearInterval(timer)
    }
  }, [isRecording])

  // Initialize camera when opened
  useEffect(() => {
    if (!isOpen) return

    const init = async () => {
      setError(null)
      setCameraReady(false)
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('getUserMedia not supported in this environment.')
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: true,
        })
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          // Autoplay inline allowed for gUM on mobile if muted + playsInline
          await videoRef.current.play().catch(() => {})
        }
        setCameraReady(true)
      } catch (e) {
        console.warn('Camera or microphone access unavailable, falling back to file capture.', e)
        setError('Camera or microphone access was denied or not available. You can still use your device camera via the capture button below.')
        setCameraReady(false)
      }
    }
    void init()

    // Cleanup on unmount/close
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try { recorderRef.current.stop() } catch {}
      }
      if (recordedUrl) {
        URL.revokeObjectURL(recordedUrl)
      }
      setIsRecording(false)
      setIsPreview(false)
      setRecordedBlob(null)
      setRecordedUrl(null)
      setDescription('')
      setMusic('Recorded Audio')
      setError(null)
      setCameraReady(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  /**
   * Start recording using MediaRecorder with MIME fallback
   */
  const startRecording = () => {
    if (!streamRef.current) {
      setError('Camera stream not available. Use the capture button below.')
      return
    }
    if (!(window as any).MediaRecorder) {
      setError('Recording is not supported by this browser. Use the capture button below.')
      return
    }
    setError(null)
    try {
      chunksRef.current = []
      const mimeType = getSupportedMimeType()
      const options: MediaRecorderOptions = mimeType ? { mimeType } : {}
      const recorder = new MediaRecorder(streamRef.current, options)
      recorderRef.current = recorder
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data)
        }
      }
      recorder.onstop = () => {
        const type = mimeType || 'video/webm'
        const blob = new Blob(chunksRef.current, { type })
        const url = URL.createObjectURL(blob)
        setRecordedBlob(blob)
        setRecordedUrl(url)
        setIsPreview(true)
      }
      recorder.start()
      setIsRecording(true)
    } catch (e) {
      console.error('Failed to start recording:', e)
      setError('Recording failed to start. Try using the capture button below.')
    }
  }

  /**
   * Stop recording
   */
  const stopRecording = () => {
    if (!recorderRef.current) return
    try {
      recorderRef.current.stop()
      setIsRecording(false)
    } catch {
      // ignore
    }
  }

  /**
   * Reset to record again
   */
  const retake = () => {
    if (recordedUrl) URL.revokeObjectURL(recordedUrl)
    setRecordedBlob(null)
    setRecordedUrl(null)
    setIsPreview(false)
    setElapsed(0)
  }

  /**
   * Handle file capture fallback (mobile camera via input)
   */
  const onFileCaptured: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const url = URL.createObjectURL(file)
      setRecordedBlob(file)
      setRecordedUrl(url)
      setIsPreview(true)
      setError(null)
    } catch (err) {
      console.error('Failed to use captured file:', err)
      setError('Failed to load captured video file.')
    }
  }

  /**
   * Save constructed Video to parent
   */
  const handleSave = async () => {
    if (!recordedBlob || !recordedUrl) return
    // Capture thumbnail
    const thumbnail = await captureThumbnailFromBlob(recordedBlob)
    const id = Date.now().toString()

    // Build a Video object for current session display
    const videoItem: Video = {
      id,
      url: recordedUrl, // object URL (works immediately for the session)
      thumbnail: thumbnail || 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/a0180a43-5b33-470c-97a0-a37b92877e75.jpg',
      description: description && description.trim().length > 0 ? description : 'Recorded on BikBok',
      music: music || 'Recorded Audio',
      user: currentUser,
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      duration: elapsed > 0 ? elapsed : 1,
      createdAt: new Date().toISOString(),
      isUserGenerated: true,
    }

    onSave(videoItem)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-2xl w-full max-w-2xl mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Camera className="w-5 h-5 text-gray-700" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Record Video</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Close recorder">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-4">
          {/* Preview / Live */}
          <div className="aspect-[9/16] w-full bg-black rounded-xl overflow-hidden relative">
            {!isPreview ? (
              cameraReady ? (
                <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-white px-4 text-center">
                  <VideoIcon className="w-10 h-10 mb-2 opacity-70" />
                  <p className="text-sm opacity-90 mb-3">
                    Camera preview unavailable. You can still capture a video using your device camera.
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors flex items-center"
                  >
                    <Smartphone className="w-4 h-4 mr-2" />
                    Use Device Camera
                  </button>
                </div>
              )
            ) : recordedUrl ? (
              <video className="w-full h-full object-cover" src={recordedUrl} controls playsInline />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white">No preview</div>
            )}

            {/* Recording badge */}
            {isRecording && (
              <div className="absolute top-3 left-3 flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/90 text-white text-sm">
                <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                <span>REC</span>
              </div>
            )}
            {/* Timer */}
            <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/60 text-white text-xs">
              {formatDuration(elapsed)}
            </div>
          </div>

          {/* Errors */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Hidden file input for camera capture fallback */}
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            capture
            className="hidden"
            onChange={onFileCaptured}
          />

          {/* Meta inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Add a caption..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <Type className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Music"
                value={music}
                onChange={(e) => setMusic(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <Music className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          {/* Left: Retake */}
          <button
            type="button"
            onClick={retake}
            disabled={!isPreview}
            className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 transition-colors"
            title="Retake"
          >
            <RotateCw className="w-4 h-4 mr-2" />
            Retake
          </button>

          {/* Center: Start/Stop */}
          <div className="flex items-center space-x-3">
            {!isRecording && !isPreview && cameraReady && (
              <button
                type="button"
                onClick={startRecording}
                className="flex items-center px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                title="Start Recording"
              >
                <Circle className="w-4 h-4 mr-2" />
                Start Recording
              </button>
            )}
            {isRecording && (
              <button
                type="button"
                onClick={stopRecording}
                className="flex items-center px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                title="Stop Recording"
              >
                <Square className="w-4 h-4 mr-2" />
                Stop
              </button>
            )}
            {!cameraReady && !isPreview && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                title="Use Device Camera"
              >
                <Smartphone className="w-4 h-4 mr-2" />
                Capture Video
              </button>
            )}
          </div>

          {/* Right: Save */}
          <button
            type="button"
            onClick={handleSave}
            disabled={!isPreview || !recordedBlob}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 transition-colors"
            title="Save to Profile"
          >
            <Save className="w-4 h-4 mr-2" />
            Save to Profile
          </button>
        </div>
      </div>
    </div>
  )
}

export default VideoRecorder
