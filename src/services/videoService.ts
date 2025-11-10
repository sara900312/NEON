import { supabase } from '../lib/supabaseClient'
import { sampleHomeContent, sampleVideos } from '../data/sampleContent'
import type { HomeContent, Video, VideoFormValues } from '../types/video'

const tableName = 'videos'

type VideoRow = {
  id?: string
  title?: string
  description?: string
  category?: string
  thumbnail_url?: string
  thumbnailUrl?: string
  stream_url?: string
  streamUrl?: string
  quality?: Video['quality']
  duration?: number
  is_featured?: boolean
  isFeatured?: boolean
  is_live?: boolean
  isLive?: boolean
  created_at?: string
  createdAt?: string
  tags?: string[]
  language?: Video['language']
  region?: string
  creator?: string
}

const mapRowToVideo = (row: VideoRow): Video => ({
  id: row.id ?? crypto.randomUUID(),
  title: row.title ?? 'Untitled stream',
  description: row.description ?? '',
  category: row.category ?? 'movie',
  thumbnailUrl: row.thumbnail_url ?? row.thumbnailUrl ?? '',
  streamUrl: row.stream_url ?? row.streamUrl ?? '',
  quality: row.quality ?? 'hd',
  duration: row.duration ?? 0,
  isFeatured: row.is_featured ?? row.isFeatured ?? false,
  isLive: row.is_live ?? row.isLive ?? false,
  createdAt: row.created_at ?? row.createdAt ?? new Date().toISOString(),
  tags: row.tags ?? [],
  language: row.language ?? 'ar',
  region: row.region ?? 'Iraq',
  creator: row.creator ?? undefined,
})

export async function fetchHomeContent(): Promise<HomeContent> {
  if (!supabase) {
    return sampleHomeContent
  }

  const baseQuery = supabase.from(tableName).select('*').eq('status', 'published')

  const [{ data: featured }, { data: live }, { data: movies }, { data: creators }] = await Promise.all([
    baseQuery.eq('is_featured', true).limit(6),
    baseQuery.eq('category', 'live').limit(12),
    baseQuery.eq('category', 'movie').order('created_at', { ascending: false }).limit(9),
    baseQuery.eq('category', 'creator').limit(9),
  ])

  return {
    featured: featured?.map(mapRowToVideo) ?? sampleHomeContent.featured,
    liveChannels: live?.map(mapRowToVideo) ?? sampleHomeContent.liveChannels,
    latestMovies: movies?.map(mapRowToVideo) ?? sampleHomeContent.latestMovies,
    localCreators: creators?.map(mapRowToVideo) ?? sampleHomeContent.localCreators,
  }
}

export async function fetchDashboardVideos(): Promise<Video[]> {
  if (!supabase) {
    return sampleVideos
  }

  const { data, error } = await supabase.from(tableName).select('*').order('created_at', { ascending: false })
  if (error) {
    throw error
  }

  return data.map(mapRowToVideo)
}

export async function createVideo(payload: VideoFormValues): Promise<Video> {
  if (!supabase) {
    return {
      id: crypto.randomUUID(),
      title: payload.title,
      description: payload.description,
      category: payload.category,
      streamUrl: payload.streamUrl,
      thumbnailUrl: payload.thumbnailUrl,
      quality: payload.quality,
      duration: payload.isLive ? 0 : 90,
      isLive: payload.isLive,
      isFeatured: false,
      createdAt: new Date().toISOString(),
      language: payload.language,
    }
  }

  const { data, error } = await supabase
    .from(tableName)
    .insert({
      title: payload.title,
      description: payload.description,
      category: payload.category,
      stream_url: payload.streamUrl,
      thumbnail_url: payload.thumbnailUrl,
      quality: payload.quality,
      is_live: payload.isLive,
      language: payload.language,
      status: 'published',
    })
    .select()
    .single()

  if (error) {
    throw error
  }

  return mapRowToVideo(data)
}

export async function deleteVideo(id: string) {
  if (!supabase) {
    return
  }

  const { error } = await supabase.from(tableName).delete().eq('id', id)
  if (error) {
    throw error
  }
}
