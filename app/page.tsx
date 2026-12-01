import { metadataPara } from '@/lib/naranja/metadata'
import { Ctx } from '@/components/site/case/ctx/Ctx'
import { Hero } from '@/components/site/case/hero/Hero'
import { Sec } from '@/components/site/case/sec/Sec'
import { Sec2 } from '@/components/site/case/sec-2/Sec2'
import { Wrap } from '@/components/site/case/wrap/Wrap'

export const metadata = metadataPara('/')

export default function Home() {
  return (
    <div id="c1" className="page" data-case="1" data-slug="aera">
      <Ctx />
      <Hero />
      <Sec />
      <Wrap />
      <Sec2 />
      <div style={{ minHeight: '300vh' }} />
    </div>
  )
}
