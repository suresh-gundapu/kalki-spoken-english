export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  language: 'English' | 'Telugu' | 'Hindi' | 'Telugu & Hindi';
  badge: string;
  videoSrc?: string; // Local public/videos/*.mp4 path
  youtubeId?: string; // Future lo Sir YouTube upload chesaka 11-char ID ikkada pettu
  poster?: string;
}

export const showcaseVideos: VideoItem[] = [
  {
    id: 'video-1',
    title: 'Welcome to KAL-KI Spoken English',
    subtitle: 'Meet K. Sitaram Sir and discover our fear-free, practical speaking method.',
    language: 'English',
    badge: 'Featured Intro',
    videoSrc: '/videos/video1.mp4',
    youtubeId: '',
    poster: '/sitaram-sir.jpg',
  },
  {
    id: 'video-2',
    title: 'Speak Fluent English with Confidence',
    subtitle: 'Simple scientific training from Telugu & Hindi to fluent English.',
    language: 'Telugu & Hindi',
    badge: 'Demo Session',
    videoSrc: '/videos/video2.mp4',
    youtubeId: '',
    poster: '/sitaram-sir.jpg',
  },
];