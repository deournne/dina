import { FadeUp, MaskWords } from '@/components/reveal'
import type { Category } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ChapterHeader({
  category,
  className,
}: {
  category: Category
  className?: string
}) {
  return (
    <header className={cn('mb-16 md:mb-28', className)}>
      <div className="flex items-end justify-between gap-6 border-b pb-6">
        <span
          aria-hidden
          className="text-[clamp(5rem,20vw,22rem)] font-light leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_var(--foreground)]"
        >
          {category.number}
        </span>
        <p className="pb-2 text-right text-xs uppercase tracking-[0.2em] text-muted-foreground md:text-sm">
          {category.label}
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-12">
        <h2 className="text-[clamp(2.5rem,7.5vw,8rem)] font-light leading-[0.98] tracking-[-0.03em] text-balance md:col-span-8">
          <MaskWords text={category.title} />
        </h2>
        <FadeUp delay={0.15} className="md:col-span-4 md:col-start-9 md:self-end">
          <p className="text-lg font-light leading-relaxed text-muted-foreground md:text-xl">
            {category.description}
          </p>
        </FadeUp>
      </div>
    </header>
  )
}
