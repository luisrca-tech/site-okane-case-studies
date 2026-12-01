import { metadataPara } from '@/lib/naranja/metadata'
import { Ctx } from '@/components/site/case/ctx/Ctx'
import { Hero } from '@/components/site/case/hero/Hero'

export const metadata = metadataPara('/')

export default function Home() {
  return (
    <div id="c1" className="page" data-case="1" data-slug="aera">
      <Ctx />
      <Hero />
      <div style={{ minHeight: '300vh' }} />
    </div>
  )
}
