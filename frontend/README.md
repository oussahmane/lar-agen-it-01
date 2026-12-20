# DZ IT Frontend

Astro frontend for the DZ IT Solutions & Systems website. It renders the public marketing site, multilingual expertise and sector pages, Laravel-backed service pages, the contact form, and the on-site assistant.

## Technology stack

- [Astro](https://docs.astro.build) 7
- React 19 for the chatbot
- TypeScript
- Tailwind CSS 4 via `@tailwindcss/vite`
- Lucide React icons in the chatbot
- Laravel API for service content
- Ollama, proxied at `/ollama`, for the chatbot

Node.js `>=22.23.4` is required.

## Project structure

```text
frontend/
├── public/
│   └── images/                 Static assets served at /images/...
├── src/
│   ├── components/
│   │   ├── chatbot/            React chatbot UI
│   │   ├── forms/              Contact form
│   │   ├── layout/             Navbar and Footer
│   │   └── sections/           Homepage and unused-but-preserved sections
│   ├── data/                   Navigation, homepage sectors, expertises, sectors, contact details
│   ├── features/
│   │   ├── contact/            Shared contact page and contact details section
│   │   ├── expertises/         Legacy expertise detail components
│   │   └── secteurs/           Sector page template and sector visuals
│   ├── i18n/                   Locale config, shared UI labels, and contact page copy
│   ├── layouts/                MainLayout
│   ├── lib/api/                Laravel and contact endpoint helpers
│   ├── pages/                  File-based routes
│   ├── styles/                 Global CSS
│   └── types/                  Shared TypeScript types
├── .env.example
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

`public/images` stays in place so existing asset URLs remain unchanged.

## Installation

```sh
cd frontend
npm install
cp .env.example .env
```

Then edit `.env` with the local Laravel URLs.

## Environment configuration

| Variable | Scope | Purpose |
| --- | --- | --- |
| `API_BASE_URL` | Server only | Laravel API base URL used at build time for service pages |
| `PUBLIC_CONTACT_ENDPOINT` | Browser | Contact form POST endpoint |

Do not prefix `API_BASE_URL` with `PUBLIC_`. The contact form is the only browser-facing endpoint.

The chatbot talks to Ollama through the Vite proxy configured in `astro.config.mjs`:

- Browser path: `/ollama/api/chat`
- Proxy target: `http://127.0.0.1:11434`

## Development commands

```sh
npm run dev
```

The site is served at `http://localhost:4321`.

## Production build commands

```sh
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`. Service pages require a reachable Laravel API at `API_BASE_URL` during the build.

## Routing and localization

Existing public URLs are preserved:

| Route | Purpose |
| --- | --- |
| `/` | French homepage |
| `/fr/about` | About page |
| `/fr/contact` | Contact page |
| `/en/contact` | English contact page |
| `/ar/contact` | Arabic contact page |
| `/fr/partners` | Partners placeholder page |
| `/fr/projects` | Projects placeholder page |
| `/fr/recrutement` | Recruitment placeholder page |
| `/fr/services/[slug]` | Laravel-backed service pages |
| `/[lang]/expertises/[slug]` | Expertise pages for `fr`, `en`, `ar` |
| `/[lang]/secteurs/[slug]` | Sector pages for `fr`, `en`, `ar` |
| `/expertise-test` | Internal expertise component gallery |

Supported locales live in `src/i18n/config.ts`. Arabic pages set `dir="rtl"`. The navbar language switcher keeps the current path and swaps the locale prefix. The French homepage remains `/`.

The `secteurs` route namespace is shared by French, English, and Arabic.

## Component organization

- `src/components/layout`: site chrome
- `src/components/sections`: homepage sections
- `src/components/forms`: contact form
- `src/components/chatbot`: assistant UI
- `src/features/secteurs`: localized sector pages
- `src/features/expertises`: older expertise detail components used by `/expertise-test`

Live expertise pages read copy from `src/data/expertises.ts`. Live sector pages read copy from `src/data/sectors.ts`.

## API integration with Laravel

Service pages call:

```text
GET ${API_BASE_URL}/services?locale=fr
```

The request helper is `src/lib/api/services.ts`. The Laravel response contract is unchanged: the service detail page still reads `result.data`.

The contact form posts JSON to `PUBLIC_CONTACT_ENDPOINT` with `name`, `email`, `company`, `phone`, `service`, `subject`, and `message`.

Official public contact details live in `src/data/contact.ts`. Leave a field empty until the confirmed company value is available. The contact page then shows a marked placeholder instead of a guessed email, phone number, WhatsApp number, address, or map location.

## How to add a new page

1. Create an `.astro` file under `src/pages/`.
2. Wrap the page in `MainLayout`.
3. Include `Navbar` and `Footer` when the page uses the site chrome.
4. Keep existing locale prefixes and public URLs unchanged.

Example: `src/pages/fr/example.astro` becomes `/fr/example`.

## How to add a new reusable component

1. Place layout chrome in `src/components/layout`.
2. Place homepage sections in `src/components/sections`.
3. Place forms in `src/components/forms`.
4. Place feature-specific page pieces in `src/features/<feature>`.
5. Import the component from the page or parent component that needs it.

Use PascalCase for Astro and React components.

## How to add a new service, expertise, or sector

**Service**

1. Add the service in Laravel. The frontend builds `/fr/services/[slug]` from the API.
2. If the service should appear in the footer, add its label and href to `footerServiceLinks` in `src/data/navigation.ts`.

**Expertise**

1. Add the slug and `fr` / `en` / `ar` copy to `src/data/expertises.ts`.
2. Add the navbar entry to the matching domain in `src/data/navigation.ts`.
3. Rebuild. The route `/[lang]/expertises/[slug]` is generated from the data file.

**Sector**

1. Add the slug and localized copy to `src/data/sectors.ts`.
2. Add a visual component in `src/features/secteurs/` and register it in `SectorPage.astro`.
3. Add the navbar and homepage entries in `src/data/navigation.ts` and `src/data/homeSectors.ts`.
4. Keep the public path under `/[lang]/secteurs/[slug]`.

## How to add or update translations

1. Keep locale codes in `src/i18n/config.ts`.
2. Update shared UI labels in `src/i18n/labels.ts`.
3. Update expertise copy in `src/data/expertises.ts`.
4. Update sector copy in `src/data/sectors.ts`.
5. Preserve existing translated text. Do not replace it with generated copy.
6. Keep Arabic pages on `dir="rtl"`.

## Preserved unused files

Some unused section files remain in `src/components/sections` because they still contain page content that may be restored later. Backup folders, setup scripts, and `ChatWindow.tsx.backup` are also kept as development history.
