'use client';

import { useState } from 'react';
import { Play, X, Sparkles, Video } from 'lucide-react';
import { showcaseVideos, type VideoItem } from '@/data/videos';

export default function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <section
      id="videos"
      className="py-20 bg-[#09090b] border-t border-white/5 px-4 sm:px-8 lg:px-12 xl:px-16"
    >
      <div className="w-full max-w-[1680px] mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#f3d98b] text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span>Watch Before You Join</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Featured <span className="text-gold-gradient">Demo Videos</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-3">
            Watch Sitaram Sir&apos;s demo sessions in English, Telugu, and Hindi to experience the
            KAL-KI Spoken English teaching approach firsthand.
          </p>
        </div>

        {/* 3-Column Balanced Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {showcaseVideos.map((video) => {
            const hasYoutube = Boolean(video.youtubeId && video.youtubeId.trim());

            return (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="luxury-card rounded-3xl overflow-hidden text-left group flex flex-col focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              >
                {/* Video Preview Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  {hasYoutube ? (
                    <img
                      src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <video
                      src={video.videoSrc}
                      poster={video.poster || '/sitaram-sir.jpg'}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/35 to-black/20" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#d4af37] text-[#09090b] shadow-lg">
                      <Video className="w-3.5 h-3.5" /> {video.badge}
                    </span>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#09090b]/80 border border-[#d4af37]/40 text-[#f3d98b]">
                      {video.language}
                    </span>
                  </div>

                  {/* Center Gold Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-[#d4af37] text-[#09090b] flex items-center justify-center shadow-[0_0_35px_rgba(212,175,55,0.55)] transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#f3d98b] transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">
                      {video.subtitle}
                    </p>
                  </div>
                  <div className="pt-4 text-xs font-semibold text-[#f3d98b] inline-flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 fill-current" /> Click to Watch Video
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#121217] rounded-2xl border border-[#d4af37]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="truncate pr-4">
                <h3 className="text-sm sm:text-base font-bold text-white truncate">
                  {activeVideo.title}
                </h3>
                <p className="text-xs text-zinc-400 truncate">{activeVideo.language}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Area (Supports both Local MP4 & Future YouTube) */}
            <div className="w-full bg-black flex items-center justify-center">
              {activeVideo.youtubeId && activeVideo.youtubeId.trim() ? (
                <div className="relative aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <video
                  src={activeVideo.videoSrc}
                  poster={activeVideo.poster || '/sitaram-sir.jpg'}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[80vh] object-contain bg-black"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}