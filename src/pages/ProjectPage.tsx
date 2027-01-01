import { Link } from 'wouter'
import { areaPath } from '@/lib/routes'
import type { Area, Project } from '@/lib/works'
import { asset } from '@/lib/utils'
import { buttonClass } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Markdown } from '@/components/ui/Markdown'
import { PageTitle } from '@/components/ui/PageTitle'

export function ProjectPage({ area, project }: { area: Area; project: Project }) {
  return (
    <article className="max-w-[72rem]">
      <Link href={areaPath(area)} className={buttonClass('outline', 'mb-7 pl-3.5')}>
        <Icon name="left" className="size-[18px] flex-none" />
        {area.title}
      </Link>
      <PageTitle className="max-w-[56rem] text-[clamp(2.1rem,4vw,3.4rem)]/[1.05]">{project.title}</PageTitle>
      {project.cover && <img src={asset(project.cover)} alt="" className="mb-7 h-auto w-full rounded-[32px]" />}
      <Card>
        <Markdown>{project.body}</Markdown>
      </Card>
    </article>
  )
}
