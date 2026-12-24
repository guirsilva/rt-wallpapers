# RT Wallpapers

Site institucional da RT Wallpapers. Next.js 16 + TypeScript + Tailwind 4 +
radix-ui, com Biome e deploy na Cloudflare (OpenNext). A mesma stack do site
La Bellezza di Stare in Piedi.

## Rodar

```bash
npm install
cp .dev.vars.example .dev.vars   # preencha RESEND_API_KEY
npm run dev                      # http://localhost:3000
npm run lint                     # Biome
npm run build
```

## Páginas

- `/`: Home, com o papel de parede rasgado que cobre a parede conforme o scroll
  (`src/components/home/wallpaper-backdrop.tsx` e `torn-edge.ts`)
- `/about`: About, com a faixa de papel em zigue-zague
  (`src/components/about/zigzag-wallpaper.tsx`)
- `/free-quote`: formulário em 4 etapas (`src/components/quote/`), validado
  também no servidor (`src/lib/quote.ts`)

Os textos de contato ficam em `src/lib/site.ts` e os cases em `src/lib/cases.ts`.
As fotos ficam em `public/images/`.

## Envio do formulário (Resend)

`POST /api/quote` valida os dados e envia um e-mail pelo Resend.

| Variável         | Obrigatória | Padrão                                   |
| ---------------- | ----------- | ---------------------------------------- |
| `RESEND_API_KEY` | sim         | (nenhum)                                 |
| `QUOTE_TO`       | não         | `rt.wallpapers01@gmail.com`              |
| `QUOTE_FROM`     | não         | `RT Wallpapers <onboarding@resend.dev>`  |

O remetente de teste `onboarding@resend.dev` só entrega para o e-mail dono da
conta do Resend. Para enviar a qualquer endereço, verifique um domínio no
Resend e use-o em `QUOTE_FROM`.

Em produção, cadastre os valores como secrets do Worker:

```bash
npx wrangler secret put RESEND_API_KEY
```

## Deploy

```bash
npm run preview   # build + preview local no runtime da Cloudflare
npm run deploy
```
