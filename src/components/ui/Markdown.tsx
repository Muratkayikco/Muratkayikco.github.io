import { Children, isValidElement, type ComponentProps, type ReactNode } from 'react'
import MarkdownToJsx from 'markdown-to-jsx/react'
import { asset, cn, external } from '@/lib/utils'
import { ButtonLink } from './Button'

/**
 * .md dosyalarında kullanılabilen hazır parçalar:
 *   <PowerBI title="" src="" />, <Button href="">, <Tip>, <Note>
 */
type WithChildren = { children?: ReactNode }

function Tip({ children }: WithChildren) {
  return (
    <p className="fill-1 mt-5 w-fit bg-clip-text font-display text-[1.12rem]/[1.45] font-bold tracking-[.015em] text-balance text-transparent">
      {children}
    </p>
  )
}

function Note({ children }: WithChildren) {
  return <p className="mt-3.5 mb-1.5 max-w-[46rem] text-[.98rem] text-soft">{children}</p>
}

function PowerBI({ title, src }: { title: string; src: string }) {
  return (
    <div className="@container mt-[18px] overflow-hidden rounded-[22px] bg-[#F7F7F7]">
      <iframe title={title} src={src} loading="lazy" allowFullScreen className="block h-[calc(91cqw+76px)] w-full" />
    </div>
  )
}

/** ![Resimde ne var](/resim.png "Resmin altındaki açıklama") */
function Photo({ src = '', alt = '', title }: ComponentProps<'img'>) {
  return (
    <figure>
      <a href={asset(src)} {...external} className="relative block aspect-[1.805] overflow-hidden rounded-[22px] bg-[#262624]">
        <img src={asset(src)} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
      </a>
      {title && <figcaption className="mt-3 text-[.98rem]/[1.45] text-soft">{title}</figcaption>}
    </figure>
  )
}

/** Alt alta yazılan resimler iki sütunlu bir ızgara olur, gerisi normal paragraftır */
function Paragraph({ children }: WithChildren) {
  const parts = Children.toArray(children).filter((c) => typeof c !== 'string' || c.trim())
  const photos = parts.filter((c) => isValidElement(c) && c.type === Photo)
  if (photos.length && photos.length === parts.length)
    return <div className={cn('my-[18px] grid gap-4 last:mb-0', photos.length > 1 && 'grid-cols-2 max-sm:grid-cols-1')}>{photos}</div>
  return <p className="mb-[1em] max-w-[46rem] text-body last:mb-0">{children}</p>
}

function Anchor({ href = '', ...props }: ComponentProps<'a'>) {
  const outside = /^https?:/.test(href) || /\.\w{2,4}$/.test(href)
  return <a href={asset(href)} {...(outside ? external : {})} {...props} className="underline underline-offset-[.3em] hover:text-mark" />
}

const list = 'mb-4 max-w-[48rem] pl-[1.2em] text-body marker:text-mark last:mb-0 [&>li]:pl-1.5 [&>li+li]:mt-3'

const overrides = {
  /* Sayfanın adı zaten büyük başlık olduğu için yazıdaki başlıklar bir kademe aşağıdan başlar */
  h1: { component: 'h3', props: { className: 'mb-4 font-display text-[clamp(1.4rem,2.4vw,1.9rem)]/[1.2] font-bold tracking-[-.015em]' } },
  h2: { component: 'h3', props: { className: 'mb-4 font-display text-[clamp(1.4rem,2.4vw,1.9rem)]/[1.2] font-bold tracking-[-.015em] not-first:mt-10' } },
  h3: { component: 'h4', props: { className: 'mt-8 mb-3 border-t border-[#3A3A38] pt-7 font-display text-[1.35rem]/[1.25] font-bold' } },
  p: { component: Paragraph },
  ul: { props: { className: cn(list, 'list-disc') } },
  ol: { props: { className: cn(list, 'list-decimal') } },
  blockquote: { props: { className: 'my-5 rounded-[20px] bg-[#262624] px-5 py-4' } },
  code: { props: { className: 'rounded-md bg-[#262624] px-1.5 py-0.5 text-[.92em]' } },
  pre: { props: { className: 'my-5 overflow-x-auto rounded-[20px] bg-[#0c0c0c] p-5 text-[.92rem]/[1.55] [&_code]:bg-transparent [&_code]:p-0' } },
  table: { props: { className: 'my-5 block overflow-x-auto text-[.98rem] [&_td]:border-t [&_td]:border-line [&_td]:py-2.5 [&_td]:pr-6 [&_th]:py-2.5 [&_th]:pr-6 [&_th]:text-left' } },
  img: { component: Photo },
  a: { component: Anchor },
  Button: { component: ({ href, children }: WithChildren & { href: string }) => (
    <ButtonLink href={asset(href)} className="mt-2.5" {...external}>{children}</ButtonLink>
  ) },
  Tip,
  Note,
  PowerBI,
} as ComponentProps<typeof MarkdownToJsx>['options'] extends infer O ? O extends { overrides?: infer V } ? V : never : never

export function Markdown({ children }: { children: string }) {
  return <MarkdownToJsx options={{ overrides, wrapper: 'div', forceBlock: true, forceWrapper: true }}>{children}</MarkdownToJsx>
}
