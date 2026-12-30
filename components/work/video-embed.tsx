import Image from 'next/image'
import { Play } from 'lucide-react'
import { cn } from '@/lib/utils'

export function VideoEmbed({
  src,
  poster,
  title,
  className,
}: {
  src: string
  poster: string
  title: string
  className?: string
}) {
  if (src) {
    return (
      <div className={cn('relative aspect-video w-full overflow-hidden bg-ink', className)}>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    )
  }

  return (
    <div className={cn('relative aspect-video w-full overflow-hidden bg-ink', className)}>
      <Image
        src={poster}
        alt={`${title} — placeholder poster frame`}
        fill
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <span className="flex size-20 items-center justify-center rounded-full border bg-ink/40 backdrop-blur-sm md:size-28">
          <Play className="size-6 fill-foreground md:size-8" aria-hidden />
        </span>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Video coming soon
        </p>
      </div>
    </div>
  )
}
