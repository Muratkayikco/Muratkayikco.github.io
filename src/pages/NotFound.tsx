import { Link } from 'wouter'
import { buttonClass } from '@/components/ui/Button'
import { PageTitle } from '@/components/ui/PageTitle'

export function NotFound() {
  return (
    <section className="max-w-[44rem]">
      <PageTitle>Bu sayfa yok</PageTitle>
      <p className="mb-7 text-[1.15rem] text-body">
        Adres değişmiş ya da yanlış yazılmış olabilir.
        <br />
        <span lang="en">This page doesn’t exist.</span>
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className={buttonClass('solid', 'min-h-[52px]')}>Ana Sayfa</Link>
        <Link href="/en/" lang="en" className={buttonClass('pill', 'px-6')}>Home page</Link>
      </div>
    </section>
  )
}
