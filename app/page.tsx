import { metadataPara } from '@/lib/naranja/metadata'
import { Ctx } from '@/components/site/case/ctx/Ctx'
import { Hero } from '@/components/site/case/hero/Hero'

export const metadata = metadataPara('/')

export default function Home() {
  return (
    <>
      <Ctx />
      <main>
        <Hero />
        <div style={{ minHeight: '300vh' }} />
      </main>
    </>
  )
}
