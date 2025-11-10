import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { InputField } from '../../components/ui/InputField'
import { TextAreaField } from '../../components/ui/TextAreaField'
import { createVideo, deleteVideo, fetchDashboardVideos } from '../../services/videoService'
import type { Video, VideoFormValues, VideoCategory } from '../../types/video'

const categories: { value: VideoCategory; label: string }[] = [
  { value: 'live', label: 'Live' },
  { value: 'movie', label: 'Movie' },
  { value: 'series', label: 'Series' },
  { value: 'podcast', label: 'Podcast' },
  { value: 'creator', label: 'Creator' },
  { value: 'kids', label: 'Child Mode' },
]

const qualities = [
  { value: 'sd', label: 'SD' },
  { value: 'hd', label: 'HD' },
  { value: 'fhd', label: 'Full HD' },
]

const defaultForm: VideoFormValues = {
  title: '',
  description: '',
  category: 'movie',
  streamUrl: '',
  thumbnailUrl: '',
  quality: 'hd',
  isLive: false,
  language: 'ar',
}

export function DashboardPage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [formValues, setFormValues] = useState<VideoFormValues>(defaultForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [filter, setFilter] = useState<VideoCategory | 'all'>('all')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchDashboardVideos()
      .then(setVideos)
      .catch((err) => {
        console.error(err)
        setError(err instanceof Error ? err.message : 'Unable to load your content')
      })
  }, [])

  const filteredVideos = useMemo(() => {
    if (filter === 'all') return videos
    return videos.filter((video) => video.category === filter)
  }, [videos, filter])

  const handleChange = <K extends keyof VideoFormValues>(key: K, value: VideoFormValues[K]) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      const created = await createVideo(formValues)
      setVideos((prev) => [created, ...prev])
      setFormValues({ ...defaultForm })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save the video'
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteVideo(id)
      setVideos((prev) => prev.filter((video) => video.id !== id))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete the video'
      setError(message)
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-3 rounded-3xl border border-accent/20 bg-surface/70 p-8 shadow-glow">
        <h1 className="text-3xl font-semibold text-gradient">Creator Control Room</h1>
        <p className="max-w-2xl text-sm text-muted">
          Upload, curate, and manage every live channel, movie, and local creator experience across Neo. Use the quick actions
          below to keep your catalog fresh for viewers across Iraq and the Middle East.
        </p>
      </header>

      <section className="grid gap-8 lg:grid-cols-[1fr_1.25fr]">
        <form onSubmit={handleSubmit} className="neo-card flex flex-col gap-5">
          <h2 className="text-lg font-semibold uppercase tracking-[0.3em] text-gold/80">Upload new media</h2>
          <InputField
            label="Title"
            placeholder="Neo Originals: Baghdad Nights"
            value={formValues.title}
            onChange={(event) => handleChange('title', event.target.value)}
            required
          />
          <TextAreaField
            label="Description"
            placeholder="Describe the storyline, featured hosts, or schedule."
            value={formValues.description}
            onChange={(event) => handleChange('description', event.target.value)}
            required
          />
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-gold/80">
              Category
              <select
                value={formValues.category}
                onChange={(event) => handleChange('category', event.target.value as VideoCategory)}
                className="rounded-xl border border-transparent bg-surface/80 px-4 py-3 text-sm text-white focus:border-accent focus:shadow-glow focus:outline-none"
              >
                {categories.map((item) => (
                  <option key={item.value} value={item.value} className="bg-background">
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-gold/80">
              Preferred quality
              <select
                value={formValues.quality}
                onChange={(event) => handleChange('quality', event.target.value as VideoFormValues['quality'])}
                className="rounded-xl border border-transparent bg-surface/80 px-4 py-3 text-sm text-white focus:border-accent focus:shadow-glow focus:outline-none"
              >
                {qualities.map((item) => (
                  <option key={item.value} value={item.value} className="bg-background">
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <InputField
              label="Stream URL"
              placeholder="https://streaming.neo/live/channel"
              value={formValues.streamUrl}
              onChange={(event) => handleChange('streamUrl', event.target.value)}
              required
            />
            <InputField
              label="Thumbnail URL"
              placeholder="https://images.neo/cover.jpg"
              value={formValues.thumbnailUrl}
              onChange={(event) => handleChange('thumbnailUrl', event.target.value)}
              required
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-gold/80">
              Language
              <select
                value={formValues.language}
                onChange={(event) => handleChange('language', event.target.value as 'ar' | 'en')}
                className="rounded-xl border border-transparent bg-surface/80 px-4 py-3 text-sm text-white focus:border-accent focus:shadow-glow focus:outline-none"
              >
                <option value="ar" className="bg-background">
                  Arabic
                </option>
                <option value="en" className="bg-background">
                  English
                </option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-gold/80">
              Is this a live channel?
              <select
                value={formValues.isLive ? 'yes' : 'no'}
                onChange={(event) => handleChange('isLive', event.target.value === 'yes')}
                className="rounded-xl border border-transparent bg-surface/80 px-4 py-3 text-sm text-white focus:border-accent focus:shadow-glow focus:outline-none"
              >
                <option value="yes" className="bg-background">
                  Yes
                </option>
                <option value="no" className="bg-background">
                  No
                </option>
              </select>
            </label>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Button type="submit" disabled={isSubmitting} className="justify-center">
            {isSubmitting ? 'Publishing…' : 'Publish to Neo'}
          </Button>
        </form>

        <div className="neo-card flex flex-col gap-4">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold uppercase tracking-[0.3em] text-gold/80">Library overview</h2>
              <p className="text-xs text-muted">
                Review uploaded content, schedule new premieres, or switch to child-friendly collections.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs uppercase tracking-[0.3em] text-muted">
                Filter
                <select
                  value={filter}
                  onChange={(event) => setFilter(event.target.value as typeof filter)}
                  className="ml-3 rounded-full bg-background px-4 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="all">All</option>
                  {categories.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </header>

          <div className="grid gap-4">
            {filteredVideos.map((video) => (
              <article
                key={video.id}
                className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-background/80 p-4 shadow-[0_25px_45px_rgba(0,0,0,0.45)] transition hover:border-accent/50 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-white">{video.title}</h3>
                  <p className="max-w-2xl text-xs text-muted">{video.description}</p>
                  <div className="flex flex-wrap items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-muted">
                    <span>{video.category}</span>
                    {video.isLive && <span className="text-red-400">Live</span>}
                    <span>{video.quality.toUpperCase()}</span>
                    {video.language && <span>{video.language.toUpperCase()}</span>}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 text-right">
                  <span className="text-xs text-muted">
                    Updated {new Date(video.createdAt).toLocaleString()}
                  </span>
                  <Button
                    type="button"
                    variant="secondary"
                    className="rounded-full px-5 text-xs"
                    onClick={() => handleDelete(video.id)}
                  >
                    Remove
                  </Button>
                </div>
              </article>
            ))}
            {filteredVideos.length === 0 && (
              <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-muted">
                No content available for this filter yet. Upload your first experience.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
