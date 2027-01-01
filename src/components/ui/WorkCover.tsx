import { asset, cn } from '@/lib/utils'
import { WORK_ART } from './WorkArt'

const fills = ['fill-1', 'fill-2', 'fill-3']

/** Resim varsa resim, çizimi olan alanlarda çizim, ikisi de yoksa renkli zeminde işin adı */
export function WorkCover({
  id, title, cover, color, className,
}: { id: string; title: string; cover?: string; color: number; className?: string }) {
  const Art = WORK_ART[id]
  return (
    <span className={cn('absolute inset-0 block', fills[color % fills.length], className)}>
      {cover ? (
        <img src={asset(cover)} alt="" draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover" />
      ) : Art ? (
        <Art />
      ) : (
        <span className="absolute inset-0 flex items-end p-[7%] text-left font-display text-[clamp(1.5rem,2.6vw,2.3rem)]/[1.08] font-bold tracking-[-.02em] text-balance text-[#17212B]">
          {title}
        </span>
      )}
    </span>
  )
}
