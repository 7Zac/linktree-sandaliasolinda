# Linktree – Sandálias Olinda

Next.js 15 + React 19 + GSAP (@gsap/react, ScrollTrigger) + react-icons.

## Rodar
```bash
npm install
cp .env.example .env.local   # preencha NEXT_PUBLIC_WHATSAPP_NUMBER (ex.: 5588999999999)
npm run dev
```

## Onde editar
- `lib/config.ts`: links das lojas, textos e lista de UFs
- `components/`: Hero (logo + ondas), Contact (atacado/varejo), OnlineLinks, Footer (símbolo, casario e ondas)
- `app/globals.css`: cores e tipografia
- `public/img/`: logo, símbolo, casario e ondas (webp otimizado)
