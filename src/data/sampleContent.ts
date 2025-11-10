import type { HomeContent, Video } from '../types/video'

const now = new Date()

const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * 60_000).toISOString()

export const sampleVideos: Video[] = [
  {
    id: 'neo-live-001',
    title: 'Neo Sports Prime',
    description: 'Live coverage of the Baghdad derby with exclusive studio analysis.',
    category: 'live',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    streamUrl: 'https://streaming.neo/live/sports-prime',
    quality: 'fhd',
    duration: 0,
    isFeatured: true,
    isLive: true,
    createdAt: minutesAgo(15),
    tags: ['sports', 'football', 'iraq'],
    language: 'ar',
    region: 'Iraq',
  },
  {
    id: 'neo-movie-001',
    title: 'Baghdad After Midnight',
    description: 'A neo-noir thriller exploring the heart of the city through AI-enhanced visuals.',
    category: 'movie',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    streamUrl: 'https://streaming.neo/vod/baghdad-after-midnight',
    quality: 'fhd',
    duration: 118,
    isFeatured: true,
    createdAt: minutesAgo(120),
    tags: ['thriller', 'ai', 'iraq'],
    language: 'ar',
    region: 'Iraq',
  },
  {
    id: 'neo-series-001',
    title: 'Beyond the Tigris',
    description: 'Documentary series following innovators reshaping the future of the Middle East.',
    category: 'series',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    streamUrl: 'https://streaming.neo/series/beyond-the-tigris',
    quality: 'hd',
    duration: 45,
    createdAt: minutesAgo(240),
    tags: ['innovation', 'documentary'],
    language: 'en',
    creator: 'Neo Studios',
  },
  {
    id: 'neo-live-002',
    title: 'Neo News 24',
    description: 'Breaking news and in-depth reports from across Iraq and the region.',
    category: 'live',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=1200&q=80',
    streamUrl: 'https://streaming.neo/live/neo-news',
    quality: 'hd',
    duration: 0,
    isLive: true,
    createdAt: minutesAgo(5),
    tags: ['news'],
    language: 'ar',
  },
  {
    id: 'neo-podcast-001',
    title: 'Voices of Basra',
    description: 'Podcast series featuring local creators and entrepreneurs.',
    category: 'podcast',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    streamUrl: 'https://streaming.neo/podcast/voices-of-basra',
    quality: 'sd',
    duration: 38,
    createdAt: minutesAgo(360),
    language: 'ar',
    creator: 'Neo Originals',
  },
  {
    id: 'neo-creator-001',
    title: 'Taste of Mosul',
    description: 'Local chef Layla shares family recipes and culinary stories.',
    category: 'creator',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    streamUrl: 'https://streaming.neo/creators/taste-of-mosul',
    quality: 'hd',
    duration: 26,
    createdAt: minutesAgo(50),
    language: 'ar',
    creator: 'Layla Kareem',
  },
]

export const sampleHomeContent: HomeContent = {
  featured: sampleVideos.filter((video) => video.isFeatured),
  liveChannels: sampleVideos.filter((video) => video.category === 'live'),
  latestMovies: sampleVideos.filter((video) => video.category === 'movie'),
  localCreators: sampleVideos.filter((video) => video.category === 'creator'),
}
