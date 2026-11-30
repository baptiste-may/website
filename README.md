# May Baptiste — Portfolio

Personal portfolio of May Baptiste, available at [may-baptiste.fr](https://may-baptiste.fr). The
site is built with [Astro](https://astro.build) 7, [Tailwind CSS](https://tailwindcss.com) 4 and
[daisyUI](https://daisyui.com) 5. Content lives in the repository as Markdown and JSON, validated by
Astro Content Collections.

Pages are prerendered at build time and served as static assets by
[Cloudflare Workers](https://workers.cloudflare.com); only the contact endpoint runs on demand. The
public pages ship no client-side JavaScript: navigation, the contact form and interactions rely on
native HTML and CSS.

## Stack

| Layer              | Choice                                           |
| ------------------ | ------------------------------------------------ |
| Framework          | Astro 7 (static pages and one API route)         |
| Styling            | Tailwind CSS 4 with daisyUI 5                    |
| Content            | Astro Content Collections, Markdown/MDX and JSON |
| Transactional mail | Resend                                           |
| Hosting            | Cloudflare Workers                               |
| Tooling            | Bun 1.4.2, TypeScript, ESLint and Prettier       |

## Requirements

- [Bun](https://bun.sh) 1.4.2, pinned in `package.json` and used by CI.
- A [Resend](https://resend.com) account and a verified sending domain (contact form only).

## Getting started

```bash
bun install
cp .env.example .env
bun run dev
```

The development server runs at <http://localhost:4321>. Fill in `.env` before starting the app; see
[Environment variables](#environment-variables).

To preview the production build locally:

```bash
bun run build
bun run preview
```

## Environment variables

| Variable         | Used by | Purpose                        |
| ---------------- | ------- | ------------------------------ |
| `RESEND_API_KEY` | Worker  | API key used by `/api/contact` |

`.env.example` lists every variable. Never commit `.env` or other secret files. In production,
`RESEND_API_KEY` is stored as a Worker secret.

## How it works

- All public pages are prerendered at build time from local content files.
- `/api/contact` is the only on-demand route (`prerender = false`). It accepts form posts, validates
  and normalizes input, rejects oversized or cross-origin requests, uses a honeypot field against
  bots, and sends the message through Resend.
- Public pages do not load client-side JavaScript.

## Project structure

```text
.
├── public/                  # Static files (favicons, robots.txt, Open Graph image)
├── src/
│   ├── assets/              # Images and global CSS (Tailwind, daisyUI)
│   ├── components/          # Astro components, grouped by feature
│   ├── content/             # Jobs, projects and legal MDX content
│   │   └── projects/        # Local project images
│   ├── data/                # Contact links (JSON)
│   ├── icons/               # Local SVG icons for contact links
│   ├── layouts/             # Shared layout and SEO metadata
│   ├── lib/contact/         # Contact form validation and Resend delivery
│   ├── pages/               # Routes: home, jobs, projects, contact, info, 404
│   │   └── api/contact.ts   # On-demand contact endpoint
│   └── types/               # Shared types (navigation, legal details)
├── astro.config.mjs         # Astro, integrations and sitemap configuration
└── wrangler.jsonc           # Cloudflare Workers configuration
```

## Content

Collections are declared in `src/content.config.ts` with Zod schemas; Astro generates their types,
so there is no separate typegen step.

| Collection     | Source                        | Used by     |
| -------------- | ----------------------------- | ----------- |
| `home`         | `src/content/home/*.md`       | `/`         |
| `jobs`         | `src/content/jobs/*.md`       | `/jobs`     |
| `projects`     | `src/content/projects/*.md`   | `/projects` |
| `legal`        | `src/content/legal/*.mdx`     | `/info`     |
| `contactLinks` | `src/data/contact-links.json` | `/contact`  |

Each entry has an explicit `order` field that controls its position on the page. Project images are
local files referenced from frontmatter, and contact SVG icons live in `src/icons/`. Add or edit an
entry, then rebuild and deploy to publish the change.

## Scripts

| Command                | Description                                 |
| ---------------------- | ------------------------------------------- |
| `bun run dev`          | Start Astro                                 |
| `bun run build`        | Build the static pages and Worker           |
| `bun run preview`      | Preview the production build locally        |
| `bun run deploy`       | Build and deploy to Cloudflare Workers      |
| `bun run lint`         | Run ESLint with zero warnings allowed       |
| `bun run lint:fix`     | Run ESLint and apply fixes                  |
| `bun run format`       | Format files with Prettier                  |
| `bun run format:check` | Check formatting without writing            |
| `bun run typecheck`    | Run `astro check`                           |
| `bun run check`        | Run format check, lint, typecheck and build |

## Code quality

- Prettier formats the codebase; ESLint enforces TypeScript, Astro, accessibility and Tailwind
  rules.
- `simple-git-hooks` runs `lint-staged` on commit, applying ESLint and Prettier to staged files.
- Imports are sorted by `@ianvs/prettier-plugin-sort-imports`, with groups for Node built-ins,
  third-party packages, the `@/` alias and relative imports.
- Tailwind classes in `.astro` files are sorted by `eslint-plugin-better-tailwindcss`, because
  `prettier-plugin-tailwindcss` does not sort them with `prettier-plugin-astro` 1.x.
- MDX files set `proseWrap: never` in `.prettierrc`, because wrapping a paragraph before inline JSX
  makes MDX treat the surrounding text as separate paragraphs.
- CI runs on every push to `master` and on pull requests: install, format check, lint, typecheck and
  build.

## Legal content

Legal notice, privacy policy, cookies, accessibility and credits are grouped on `/info`. Their
content lives as MDX files in `src/content/legal/`, while shared publisher, host and processor
details live in `src/types/legal.ts`.

The publisher has opted not to publish a postal address under article 1-1, II of the French LCEN.
That option requires the hosting provider to hold the publisher's full identity: keep the Cloudflare
account details up to date before going live. Update `src/types/legal.ts` whenever the publisher's
status, host or processors change.

## Deployment

The site is deployed to Cloudflare Workers through the `@astrojs/cloudflare` adapter. Static pages
are served as assets, while `/api/*` is routed to the Worker first (see `wrangler.jsonc`).

1. Add the Resend API key as a Worker secret:
   ```bash
   bunx wrangler secret put RESEND_API_KEY
   ```
2. Deploy. With Workers Builds, push the branch and let Cloudflare run `bun run check` and deploy.
   To deploy from your machine, run `bun run deploy`.
3. Attach `may-baptiste.fr` to the `may-baptiste-website` Worker in the Cloudflare dashboard
   (Workers & Pages > `may-baptiste-website` > Settings > Domains & Routes).

Application code is host-agnostic: the form posts to `/api/contact`, the route uses standard
`Request`/`Response` objects, and email delivery is isolated in `src/lib/contact/send-email.ts`.
Moving to another platform such as Vercel would only require a different adapter and deployment
configuration.

### Resend setup

1. Create an account on [resend.com](https://resend.com).
2. Verify `may-baptiste.fr` by adding the DNS records Resend provides in Cloudflare: DKIM on
   `resend._domainkey`, plus SPF and return-path MX records on the `send` subdomain (for example
   `send.may-baptiste.fr`).
3. Leave the root MX records unchanged; they still point to the Ionos mailbox.
4. Create an API key and store it as described above.

Messages are sent to `pro@may-baptiste.fr`, with the visitor's address as `Reply-To`.

For local testing, add `RESEND_API_KEY` to `.env`. The build writes it to `dist/server/.dev.vars`
for `wrangler dev`; rebuild before starting the Worker after changing the value.

### Rebuilding after content changes

Content is read at build time from the repository. Commit the change and let the deployment build
it, or run `bun run deploy` manually.
