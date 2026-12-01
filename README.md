# site-base

Template Next.js da esteira-de-sites (ADR-026). O runner copia esta pasta no PREPARE e grava a versão (`SITE_BASE_VERSAO` em `../src/site-base.ts`, igual ao `version` do `package.json`; mudou o template, sobe os dois). Não é membro do workspace do bun: usa pnpm.

## O que o fluxo preenche

| Arquivo | Quem preenche | Conteúdo |
|---|---|---|
| `lib/site/config.ts` | PORT, CONTENT, SITE_SETUP | marca, logo, cores, páginas, coleções (alimentam metadata, OG e sitemap), textos do banner |
| `lib/site/sociais.json` | PORT (`configuracao.sociais`) | links das redes; vazio = ícone escondido |
| `lib/site/hashes.json` | PORT (Mapa do site) | `#slug` legado → rota |
| `public/og/compartilhamento.jpg` + `site.og` | OG (gerar) | imagem de compartilhamento escolhida entre as candidatas do Mapa, já no corte 1200×630; sem ela, o OG usa as cores da marca |
| `app/**/page.tsx` | PORT | páginas portadas; cada uma exporta `metadata = metadataPara('/rota')` e ganha `opengraph-image.tsx` com `export default ogDaRota('/rota')` |

Padrões prontos em `components/naranja/` (regra de ativação no comentário de cada um e em `patterns.json`). `app/padroes-naranja/` são as páginas de sonda dos e2e; só existem com `NW_PADROES=1` e podem ser apagadas no PREPARE.

## Variáveis

Ver `.env.example`. São lidas no build: mudar um valor exige novo deploy.

## Comandos

- `pnpm install && pnpm build`
- Testes de lógica: `bun test` em `packages/fluxos/esteira-de-sites`.
- e2e (frente G): `pnpm exec playwright test` faz quatro builds (preview, direto, banner, GTM). `E2E_ALVOS=preview` limita.
