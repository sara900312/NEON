import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { fetchHomeContent } from '../../services/videoService'
import type { HomeContent, Video } from '../../types/video'

function FeaturedCard({ video }: { video: Video }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-surface/60 via-background to-black shadow-[0_45px_90px_rgba(0,0,0,0.55)]">
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-end gap-4 p-8">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-gold/90">
          {video.category}
          {video.isLive && <span className="animate-pulse text-red-400">● Live</span>}
        </span>
        <h2 className="text-3xl font-semibold text-white drop-shadow-xl">{video.title}</h2>
        <p className="max-w-3xl text-sm text-muted">{video.description}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Button className="rounded-full px-6 text-xs" glow>
            ▶ Watch Now
          </Button>
          <button className="rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-muted transition hover:border-accent hover:text-white">
            + Add to My List
          </button>
        </div>
      </div>
    </article>
  )
}

function VideoCard({ video }: { video: Video }) {
  return (
    <article className="group flex flex-col gap-3 rounded-2xl border border-white/5 bg-surface/60 p-4 transition hover:border-accent/60 hover:shadow-glow">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="h-44 w-full object-cover transition duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <span className="absolute right-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs uppercase tracking-[0.3em] text-gold">
          {video.quality}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-white">{video.title}</h3>
        <p className="line-clamp-2 text-xs text-muted">{video.description}</p>
        <div className="flex flex-wrap items-center gap-2 text-[0.65rem] uppercase tracking-[0.4em] text-muted">
          <span>{video.category}</span>
          {video.isLive && <span className="text-red-400">● Live</span>}
          {video.language && <span>{video.language.toUpperCase()}</span>}
        </div>
      </div>
    </article>
  )
}

export function HomePage() {
  const [content, setContent] = useState<HomeContent | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    fetchHomeContent()
      .then((data) => {
        setContent(data)
      })
      .catch((err) => {
        console.error(err)
        setError(err instanceof Error ? err : new Error('Failed to load home content'))
      })
      .finally(() => setIsLoading(false))
  }, [])

  if (isLoading) {
    return (
      <section className="neo-card">
        <p className="animate-pulse text-sm text-muted">Loading featured experiences…</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="neo-card">
        <p className="text-sm text-red-400">{error.message}</p>
      </section>
    )
  }

  if (!content) {
    return null
  }

  return (
    <div className="flex flex-col gap-12">
      {content.featured[0] && <FeaturedCard video={content.featured[0]} />}

      <section className="flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <h2 className="neo-section-title">Live Channels</h2>
          <Button variant="ghost" className="text-xs">
            View all
          </Button>
        </header>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {content.liveChannels.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <h2 className="neo-section-title">Latest Movies</h2>
          <Button variant="ghost" className="text-xs">
            Explore catalog
          </Button>
        </header>
        <div className="neo-grid">
          {content.latestMovies.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <h2 className="neo-section-title">Local Creators</h2>
          <Button variant="ghost" className="text-xs">
            Meet the community
          </Button>
        </header>
        <div className="neo-grid">
          {content.localCreators.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </div>
  )
}
