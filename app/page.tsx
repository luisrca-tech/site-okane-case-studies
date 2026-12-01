import { metadataPara } from '@/lib/naranja/metadata'
import { Ctx } from '@/components/site/case/ctx/Ctx'
import { site } from '@/lib/site/config'

export const metadata = metadataPara('/')

/** Placeholder home: the PORT step replaces it with the ported page. */
export default function Home() {
  return (
    <>
      <Ctx />
      <main className="nw-base" style={{ minHeight: '300vh' }}>
        <h1>{site.marca}</h1>
        <p>{site.descricao}</p>
      </main>
    </>
  )
}
