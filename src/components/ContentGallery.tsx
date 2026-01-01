import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Image as ImageIcon, Music, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { images, videos, audioTracks } from './MediaLibrary';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ContentGalleryProps {
  category?: 'all' | 'images' | 'videos' | 'audio';
}

export const ContentGallery: React.FC<ContentGalleryProps> = ({ category = 'all' }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const allImages = [
    { src: images.hero.metaverse, title: 'Metaverse Hero', category: 'hero' },
    { src: images.hero.dreamspace, title: 'DreamSpace', category: 'hero' },
    { src: images.hero.concert, title: 'Concierto Sensorial', category: 'entertainment' },
    { src: images.hero.marketplace, title: 'Marketplace', category: 'commerce' },
    { src: images.characters.isabella, title: 'Isabella AI', category: 'characters' },
    { src: images.characters.anubis, title: 'Anubis Sentinel', category: 'security' },
    { src: images.features.blockchain, title: 'Blockchain', category: 'tech' },
    { src: images.features.loteria, title: 'Lotería TAMV', category: 'gaming' },
    { src: images.features.neuralNetwork, title: 'Red Neural', category: 'tech' },
    { src: images.features.dao, title: 'DAO Governance', category: 'governance' },
    { src: images.features.creator, title: 'Creator Studio', category: 'creator' },
    { src: images.features.achievements, title: 'Logros', category: 'gamification' },
    { src: images.features.chatXr, title: 'Chat XR', category: 'social' },
    { src: images.features.streaming, title: 'Streaming', category: 'streaming' },
    { src: images.features.wallet, title: 'Wallet', category: 'finance' },
    { src: images.features.university, title: 'Universidad', category: 'education' },
    { src: images.features.security, title: 'Seguridad', category: 'security' },
    { src: images.features.audio, title: 'Audio 3D', category: 'audio' },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="images" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-background/50 backdrop-blur-xl border border-primary/20">
          <TabsTrigger value="images" className="data-[state=active]:bg-primary/20">
            <ImageIcon className="w-4 h-4 mr-2" /> Imágenes ({allImages.length})
          </TabsTrigger>
          <TabsTrigger value="videos" className="data-[state=active]:bg-primary/20">
            <Play className="w-4 h-4 mr-2" /> Videos ({videos.length})
          </TabsTrigger>
          <TabsTrigger value="audio" className="data-[state=active]:bg-primary/20">
            <Music className="w-4 h-4 mr-2" /> Audio ({audioTracks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="images" className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
                onClick={() => {
                  setSelectedImage(img.src);
                  setCurrentIndex(index);
                }}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-sm font-medium text-foreground">{img.title}</p>
                    <p className="text-xs text-muted-foreground">{img.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="videos" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="overflow-hidden bg-background/50 backdrop-blur-xl border-primary/20 group cursor-pointer">
                  <div className="relative aspect-video">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-background/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                        <Play className="w-8 h-8 text-primary-foreground ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-background/80 rounded text-xs">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-foreground">{video.title}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{video.category}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="audio" className="mt-6">
          <div className="space-y-3">
            {audioTracks.map((track, index) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-4 bg-background/50 backdrop-blur-xl border-primary/20 flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/30 to-tamv-magenta/30 flex items-center justify-center">
                    <Music className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{track.title}</h3>
                    <p className="text-sm text-muted-foreground">{track.artist} • {track.genre}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{track.duration}</span>
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-5 h-5" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-8"
            onClick={() => setSelectedImage(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2"
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>

            <motion.img
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={allImages[currentIndex].src}
              alt={allImages[currentIndex].title}
              className="max-w-full max-h-full object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2"
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >
              <ChevronRight className="w-8 h-8" />
            </Button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <p className="text-lg font-medium">{allImages[currentIndex].title}</p>
              <p className="text-sm text-muted-foreground">{currentIndex + 1} / {allImages.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContentGallery;
