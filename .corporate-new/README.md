# BuduTech Corporate Website

Production-oriented Next.js corporate website for BuduTech Services LTD.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Lucide React

## Local setup

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

## Vercel

Import the repository into Vercel. No special build command is required; Vercel will use `next build`.

Add the variables from `.env.example` in the Vercel project settings. Replace the placeholder WhatsApp number, phone and email before production.

## Important before launch

1. Replace the placeholder contact details in `.env.local` / Vercel environment variables.
2. Replace the starter privacy and terms content with your approved policies.
3. Verify every price and service scope before publishing.
4. Add your real logo and approved brand assets if desired.
5. Connect your analytics and Meta Pixel IDs through a proper environment-backed implementation.
6. Test WhatsApp links on mobile.
7. Test every service URL and sitemap after deployment.
8. Connect `blog.budutech.app` as the Knowledge Hub.

## Architecture

`budutech.app` is the corporate/commercial layer.

`blog.budutech.app` remains the long-form knowledge and SEO/AEO layer.

The service data is centralised in `data/services.ts` so pricing and service content are not scattered across the UI.
