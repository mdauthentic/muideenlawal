> The old version of my website has been moved to a [different repository](https://github.com/mdauthentic/dev-folio).

This is my personal website, built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/). It is a single-column page with notes on my work and interests, a light/dark theme toggle, and privacy and support pages for my apps.

## Cloning

Feel free to clone, modify and use this as you wish, but kindly remove all my personal information.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site. `npm run build` creates a production build and `npm run lint` runs ESLint.

## Where things live

| Path                        | What it is                                                     |
| --------------------------- | -------------------------------------------------------------- |
| `src/app/page.tsx`          | Home page: bio, Interests, Work, Notes and Relevant Experience |
| `src/app/[entry]/page.tsx`  | Note pages such as `/c12`, `/reading` and `/notes`             |
| `src/content/entries.tsx`   | Text for every note page, and the note link lists              |
| `src/components/profile.ts` | Name, tagline, social links and experience                     |
| `src/components/site/`      | Header, footer, theme toggle, prose styles and shared classes  |
| `src/app/recurden/`         | Recurden privacy and support pages                             |
| `src/app/globals.css`       | Tailwind setup, fonts and the `light:` theme variant           |

## Styling

Styling uses Tailwind's built-in tokens (mostly the `stone` palette). The only custom colours are the C12 and Opensee brand colours on the home page hover tiles. Dark is the default theme; `light:` classes apply when `<html data-theme="light">` is set by the theme toggle. Fonts are [Geist and Geist Mono](https://vercel.com/font), loaded through `next/font`, and icons come from [lucide-react](https://lucide.dev/).
