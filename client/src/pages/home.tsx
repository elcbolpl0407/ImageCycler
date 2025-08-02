import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ChevronLeft, ChevronRight, Play, Pause, ZoomIn, ZoomOut, Settings, Info, Expand, X, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ImageData {
  id: string;
  url: string;
  alt: string;
  filename: string;
  dimensions: string;
  fileSize: string;
  format: string;
  dateTaken: string;
  description: string;
}

const SAMPLE_IMAGES: ImageData[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2940&h=1960',
    alt: 'Mountain landscape with snow-capped peaks',
    filename: 'mountain-landscape.jpg',
    dimensions: '2940 × 1960',
    fileSize: '2.4 MB',
    format: 'JPEG',
    dateTaken: 'March 15, 2024',
    description: 'A breathtaking mountain landscape featuring snow-capped peaks against a dramatic sky filled with clouds.'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2940&h=1960',
    alt: 'Serene ocean sunset',
    filename: 'ocean-sunset.jpg',
    dimensions: '2940 × 1960',
    fileSize: '1.8 MB',
    format: 'JPEG',
    dateTaken: 'February 28, 2024',
    description: 'A serene ocean sunset with orange and purple hues painting the sky and reflecting on calm waters.'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2940&h=1960',
    alt: 'Dense green forest',
    filename: 'forest-landscape.jpg',
    dimensions: '2940 × 1960',
    fileSize: '3.1 MB',
    format: 'JPEG',
    dateTaken: 'April 12, 2024',
    description: 'A dense green forest with tall trees creating a misty, ethereal atmosphere in the early morning light.'
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2940&h=1960',
    alt: 'Desert landscape with golden dunes',
    filename: 'desert-dunes.jpg',
    dimensions: '2940 × 1960',
    fileSize: '2.2 MB',
    format: 'JPEG',
    dateTaken: 'January 18, 2024',
    description: 'Golden sand dunes stretching endlessly under a clear blue sky, showcasing the beauty of desert landscapes.'
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2940&h=1960',
    alt: 'Urban cityscape at night',
    filename: 'city-skyline.jpg',
    dimensions: '2940 × 1960',
    fileSize: '2.8 MB',
    format: 'JPEG',
    dateTaken: 'March 25, 2024',
    description: 'A vibrant urban cityscape at night with illuminated skyscrapers creating a dazzling display of lights.'
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2940&h=1960',
    alt: 'Aurora borealis',
    filename: 'aurora-borealis.jpg',
    dimensions: '2940 × 1960',
    fileSize: '1.9 MB',
    format: 'JPEG',
    dateTaken: 'December 10, 2023',
    description: 'The magnificent aurora borealis dancing across a starry night sky, creating ribbons of green and blue light.'
  }
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showImageInfo, setShowImageInfo] = useState(false);
  const [showKeyboardHints, setShowKeyboardHints] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const imagePreloadRef = useRef<{ [key: string]: HTMLImageElement }>({});
  const touchStartXRef = useRef(0);
  const { toast } = useToast();

  const currentImage = SAMPLE_IMAGES[currentIndex];
  const progress = ((currentIndex + 1) / SAMPLE_IMAGES.length) * 100;

  // Preload images for better performance
  useEffect(() => {
    SAMPLE_IMAGES.forEach((image) => {
      if (!imagePreloadRef.current[image.id]) {
        const img = new Image();
        img.src = image.url;
        imagePreloadRef.current[image.id] = img;
      }
    });
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      autoplayIntervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % SAMPLE_IMAGES.length);
      }, 3000 / playbackSpeed);
      return () => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current);
        }
      };
    } else {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
        autoplayIntervalRef.current = null;
      }
    }
  }, [isPlaying, playbackSpeed]);

  // Show keyboard hints on first load
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowKeyboardHints(true);
      setTimeout(() => setShowKeyboardHints(false), 5000);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault();
          nextImage();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          prevImage();
          break;
        case ' ':
          e.preventDefault();
          toggleAutoplay();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case '+':
        case '=':
          e.preventDefault();
          zoomIn();
          break;
        case '-':
          e.preventDefault();
          zoomOut();
          break;
        case '?':
          e.preventDefault();
          setShowKeyboardHints(true);
          setTimeout(() => setShowKeyboardHints(false), 5000);
          break;
        case 'Escape':
          e.preventDefault();
          setShowImageInfo(false);
          setShowKeyboardHints(false);
          if (isFullscreen) {
            toggleFullscreen();
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isFullscreen]);

  // Touch/swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
  };

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SAMPLE_IMAGES.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + SAMPLE_IMAGES.length) % SAMPLE_IMAGES.length);
  }, []);

  const selectImage = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const toggleAutoplay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const zoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev + 25, 300));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomLevel(prev => Math.max(prev - 25, 50));
  }, []);

  const handleImageClick = useCallback(() => {
    if (zoomLevel > 100) {
      setZoomLevel(100);
      setIsZoomed(false);
    } else {
      setZoomLevel(150);
      setIsZoomed(true);
    }
  }, [zoomLevel]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(() => {
        toast({
          title: "Fullscreen Error",
          description: "Unable to enter fullscreen mode",
          variant: "destructive"
        });
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  }, [toast]);

  const toggleImageInfo = useCallback(() => {
    setShowImageInfo(prev => !prev);
  }, []);

  const cyclePlaybackSpeed = useCallback(() => {
    setPlaybackSpeed(prev => {
      const speeds = [0.5, 1, 1.5, 2];
      const currentIndex = speeds.indexOf(prev);
      return speeds[(currentIndex + 1) % speeds.length];
    });
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-sans">
      {/* Background Image Display */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${
          zoomLevel > 100 ? 'zoom-cursor-out' : 'zoom-cursor-in'
        }`}
        style={{
          backgroundImage: `url('${currentImage.url}')`,
          transform: `scale(${zoomLevel / 100})`,
          transformOrigin: 'center center'
        }}
        onClick={handleImageClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      />

      {/* Loading Indicator */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center"
          >
            <div className="glass-morphism rounded-2xl p-8 flex flex-col items-center space-y-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <span className="text-white text-sm">Loading image...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 z-20 p-6">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3 glass-morphism rounded-xl px-4 py-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Eye className="text-white w-4 h-4" />
            </div>
            <h1 className="text-white font-semibold text-lg">VisioSphere</h1>
          </div>

          {/* Image Counter and Info */}
          <div className="glass-morphism rounded-xl px-4 py-2 text-white">
            <div className="flex items-center space-x-4">
              <span className="text-sm opacity-80">
                {currentIndex + 1} / {SAMPLE_IMAGES.length}
              </span>
              <div className="w-px h-4 bg-white opacity-30"></div>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-blue-400 transition-colors p-1"
                onClick={toggleImageInfo}
              >
                <Info className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-blue-400 transition-colors p-1"
                onClick={toggleFullscreen}
              >
                <Expand className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <Button
        variant="ghost"
        size="lg"
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 glass-morphism rounded-full w-12 h-12 text-white hover:bg-white hover:bg-opacity-20 transition-all duration-200 hover:scale-110 p-0"
        onClick={prevImage}
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>

      <Button
        variant="ghost"
        size="lg"
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 glass-morphism rounded-full w-12 h-12 text-white hover:bg-white hover:bg-opacity-20 transition-all duration-200 hover:scale-110 p-0"
        onClick={nextImage}
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
        {/* Thumbnail Strip */}
        <div className="mb-4">
          <div className="glass-dark rounded-xl p-3">
            <div className="flex items-center space-x-3 overflow-x-auto scrollbar-hide">
              {SAMPLE_IMAGES.map((image, index) => (
                <Button
                  key={image.id}
                  variant="ghost"
                  className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden p-0 transition-all duration-200 ${
                    index === currentIndex 
                      ? 'thumbnail-active scale-105' 
                      : 'opacity-70 hover:opacity-100'
                  }`}
                  onClick={() => selectImage(index)}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-between">
          {/* Left Controls */}
          <div className="flex items-center space-x-3">
            {/* Play/Pause Button */}
            <Button
              variant="ghost"
              size="lg"
              className="glass-morphism rounded-full w-12 h-12 text-white hover:bg-white hover:bg-opacity-20 transition-all duration-200 p-0"
              onClick={toggleAutoplay}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>
            
            {/* Zoom Controls */}
            <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-blue-400 transition-colors p-1"
                onClick={zoomOut}
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-white text-sm px-2">{zoomLevel}%</span>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-blue-400 transition-colors p-1"
                onClick={zoomIn}
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex-1 mx-6">
            <div className="glass-morphism rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-3">
            {/* Speed Control */}
            <Button
              variant="ghost"
              className="glass-morphism rounded-full px-4 py-2 text-white text-sm hover:bg-white hover:bg-opacity-20 transition-all duration-200"
              onClick={cyclePlaybackSpeed}
            >
              {playbackSpeed}x
            </Button>
            
            {/* Settings */}
            <Button
              variant="ghost"
              size="lg"
              className="glass-morphism rounded-full w-12 h-12 text-white hover:bg-white hover:bg-opacity-20 transition-all duration-200 p-0"
              onClick={() => setShowKeyboardHints(true)}
            >
              <HelpCircle className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Keyboard Hints */}
      <AnimatePresence>
        {showKeyboardHints && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 right-6 z-30"
          >
            <div className="control-hint rounded-xl p-4 text-white text-sm space-y-2 min-w-64">
              <h3 className="font-semibold mb-3 text-blue-400">Keyboard Controls</h3>
              <div className="flex justify-between">
                <span className="opacity-80">Next image</span>
                <span className="font-mono bg-white bg-opacity-20 px-2 py-1 rounded text-xs">→</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-80">Previous image</span>
                <span className="font-mono bg-white bg-opacity-20 px-2 py-1 rounded text-xs">←</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-80">Toggle play</span>
                <span className="font-mono bg-white bg-opacity-20 px-2 py-1 rounded text-xs">Space</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-80">Fullscreen</span>
                <span className="font-mono bg-white bg-opacity-20 px-2 py-1 rounded text-xs">F</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-80">Zoom in/out</span>
                <span className="font-mono bg-white bg-opacity-20 px-2 py-1 rounded text-xs">+/-</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Info Modal */}
      <AnimatePresence>
        {showImageInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setShowImageInfo(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-dark rounded-2xl p-6 m-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold text-lg">Image Details</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:text-red-400 transition-colors p-1"
                  onClick={() => setShowImageInfo(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3 text-white">
                <div className="flex justify-between">
                  <span className="opacity-80">Filename:</span>
                  <span className="font-mono text-sm">{currentImage.filename}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">Dimensions:</span>
                  <span>{currentImage.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">Size:</span>
                  <span>{currentImage.fileSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">Format:</span>
                  <span>{currentImage.format}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">Date taken:</span>
                  <span>{currentImage.dateTaken}</span>
                </div>
                <div className="pt-2 border-t border-white border-opacity-20">
                  <span className="opacity-80 block mb-2">Description:</span>
                  <p className="text-sm leading-relaxed">{currentImage.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
