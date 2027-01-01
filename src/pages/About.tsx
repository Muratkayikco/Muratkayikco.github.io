import { useT } from '@/i18n'
import { Card } from '@/components/ui/Card'
import { PageTitle } from '@/components/ui/PageTitle'

const heading = 'mt-12 mb-5 font-display text-[clamp(1.6rem,3vw,2.2rem)]/[1.15] font-bold tracking-[-.02em]'

export function About() {
  const t = useT()
  return (
    <section className="max-w-[56rem]">
      <PageTitle>{t('nav.about')}</PageTitle>
      {t('about.paragraphs').map((text) => (
        <p key={text} className="mb-[1em] max-w-[44rem] text-[1.2rem]/[1.65] text-body">{text}</p>
      ))}
      <h2 className={heading}>{t('about.experience')}</h2>
      <ol>
        {t('about.jobs').map((job) => (
          <li key={job.when} className="grid grid-cols-[minmax(0,4fr)_minmax(0,9fr)] gap-x-8 gap-y-1 border-t border-line py-[22px] last:border-b max-md:grid-cols-1">
            <span className="leading-[1.6] text-soft">{job.when}</span>
            <div>
              <h3 className="font-display text-[1.25rem]/[1.3] font-[650]">{job.title}</h3>
              <span className="text-soft">{job.where}</span>
              <p className="mt-2 max-w-[44rem] text-[1.06rem]/[1.65] text-body">{job.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className={heading}>{t('about.skillsTitle')}</h2>
      <Card tone="light" className="px-[clamp(24px,3.4vw,44px)] py-[clamp(12px,1.6vw,20px)]">
        <dl>
          {t('about.skills').map((skill) => (
            <div key={skill.name} className="grid grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-x-8 gap-y-1 border-[#D9D9D6] py-[22px] not-first:border-t max-md:grid-cols-1">
              <dt className="font-display text-[1.15rem]/[1.4] font-bold">{skill.name}</dt>
              <dd className="text-[1.08rem]/[1.55]">{skill.text}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  )
}
