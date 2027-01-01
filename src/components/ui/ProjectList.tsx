import { Link } from 'wouter'
import { useT } from '@/i18n'
import { projectPath } from '@/lib/routes'
import type { Area } from '@/lib/works'
import { WorkCover } from './WorkCover'

/** Bir iş alanının içindeki projeler. Proje yoksa hiçbir şey görünmez. */
export function ProjectList({ area, color }: { area: Area; color: number }) {
  const t = useT()
  if (!area.projects.length) return null
  return (
    <section className="mt-8 border-t border-[#3A3A38] pt-7">
      <h4 className="font-display text-[1.35rem]/[1.25] font-bold">{t('works.projects')}</h4>
      <ul className="mt-[18px] grid grid-cols-2 gap-x-4 gap-y-7 max-sm:grid-cols-1">
        {area.projects.map((project, i) => (
          <li key={project.id}>
            <Link href={projectPath(area, project)} className="group block" aria-label={project.title}>
              <span className="relative block aspect-[1.805] overflow-hidden rounded-[22px]">
                <WorkCover id={project.id} title={project.title} cover={project.cover} color={color + i} />
              </span>
              {project.cover && (
                <b className="mt-3 block font-display text-[1.15rem]/[1.3] font-[650] group-hover:text-mark">{project.title}</b>
              )}
              {project.description && <span className="mt-3 block text-[.98rem]/[1.45] text-soft">{project.description}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
