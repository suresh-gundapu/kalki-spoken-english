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
    title: 'Telugu to Fluent English Mastery',
    subtitle: 'Simple, scientific Spoken English training explained clearly for Telugu learners.',
    language: 'Telugu',
    badge: 'Telugu Demo',
    videoSrc: '/videos/video2.mp4',
    youtubeId: '',
    poster: '/sitaram-sir.jpg',
  },
  {
    id: 'video-3',
    title: 'Hindi se Fluent English Seekhein',
    subtitle: 'Build unstoppable speaking confidence with easy Hindi-to-English practical coaching.',
    language: 'Hindi',
    badge: 'Hindi Demo',
    videoSrc: '/videos/video3.mp4',
    youtubeId: '',
    poster: '/sitaram-sir.jpg',
  },
];