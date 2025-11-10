export type VideoCategory =
  | 'live'
  | 'movie'
  | 'series'
  | 'podcast'
  | 'creator'
  | 'kids'

export type VideoQuality = 'sd' | 'hd' | 'fhd'

export interface Video {
  id: string
  title: string
  description: string
  category: VideoCategory
  thumbnailUrl: string
  streamUrl: string
  quality: VideoQuality
  duration: number
  isFeatured?: boolean
  isLive?: boolean
  createdAt: string
  tags?: string[]
  language?: 'ar' | 'en'
  region?: string
  creator?: string
}

export interface HomeContent {
  featured: Video[]
  liveChannels: Video[]
  latestMovies: Video[]
  localCreators: Video[]
}

export interface VideoFormValues {
  title: string
  description: string
  category: VideoCategory
  streamUrl: string
  thumbnailUrl: string
  quality: VideoQuality
  isLive: boolean
  language: 'ar' | 'en'
}
