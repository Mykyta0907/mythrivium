# Mythrivium NFT Studio

Mythrivium is a creative NFT studio specializing in crafting unique digital collections and art projects for blockchain platforms. We bring together artists, developers, and marketers to turn ideas into sought-after tokens that inspire and deliver value to their owners.

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Sass (SCSS)](https://sass-lang.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: [MongoDB](https://www.mongodb.com/)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation
- **Mailing**: [Nodemailer](https://nodemailer.com/)
- **Media Hosting**: [Cloudinary](https://cloudinary.com/)
- **Testing**: [Jest](https://jestjs.io/) with [Testing Library](https://testing-library.com/)
- **Containers**: [Docker](https://www.docker.com/), for a local production build

## 📦 Pages

- `/`: hero artwork and an artwork marquee.
- `/services`: studio services.
- `/nft`: kinds of NFT work.
- `/jobs`: collections made by the studio.
- `/jobs/[slug]`: the gallery of one collection.
- `/about`: the studio.
- `/contacts`: contact form, sent by email through `POST /api/contacts`.

## 🛠️ Getting Started

### Prerequisites

- Node.js 22 or later (CI and Docker use 24)
- pnpm 12
- MongoDB with the `home`, `services`, `nft`, `jobs` and `gallery` collections
- Gmail account with an app password, for the contact form

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://gitlab.com/mykyta0907/mythrivium.git
   cd mythrivium
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Environment variables**: create `.env.local` in the root directory.
   ```env
   MONGODB_URI=your_mongodb_connection_string
   MONGODB_DB=data
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_specific_password
   ```
   `MONGODB_DB` must name an existing database: a wrong name gives no error, and the pages that read data show "not found".

   `src/shared/api/cloudinary.ts` reads `CLOUDINARY_CLOUDINARY_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`. No page imports it.

4. **Run the development server**:
   ```bash
   pnpm dev
   ```

5. **Open the app**: [http://localhost:3000](http://localhost:3000).

## 🐳 Docker

Runs a production build locally, without Node.js or pnpm on the host. It needs Docker running and the same `.env.local`.

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Stop `pnpm dev` first, both use port 3000.

- `docker compose up -d`: start in the background.
- `docker compose logs -f web`: follow the logs.
- `docker compose down`: stop and remove the container.

Rebuild with `--build` after changing code, dependencies or `NEXT_PUBLIC_BASE_URL`.

- The build reads the database, so `MONGODB_URI` must be reachable while building.
- `NEXT_PUBLIC_BASE_URL` is written into the client bundle at build time. Keep it `http://localhost:3000`, otherwise the contact form posts to another site.
- `.env.local` is passed to the build as a secret and to the container at run time. It is not copied into the image.
- The contact form in the container sends real email.

## 📂 Project Structure

The codebase follows [Feature-Sliced Design](https://feature-sliced.design/). Each layer may only
import from the layers below it (`app` → `views` → `widgets` → `shared`).

- `src/app/`: routes, layout and the API route.
- `src/views/`: page compositions rendered by `app/**/page.tsx`.
- `src/widgets/`: header, footer, contact form, artwork marquee, loading screen.
- `src/shared/`:
  - `api/`: MongoDB and Cloudinary access.
  - `config/`: static texts, navigation, gallery slugs, metadata.
  - `lib/`: pure helpers.
  - `schemas/`: Zod schemas.
  - `types/`: data types.
  - `ui/`: call-to-action band and motion wrappers.

Design tokens are CSS variables in `src/app/globals.scss`.

A new gallery collection needs a document in the `gallery` collection and its slug in `gallerySlugs` (`src/shared/config/constants.tsx`).

## 📜 Scripts

- `pnpm dev`: fixes lint errors, then starts the development server.
- `pnpm build`: production build. It reads the database.
- `pnpm start`: starts the production server. Next.js may warn because of `output: "standalone"`; Docker runs `node server.js` instead.
- `pnpm lint:fix`: runs ESLint and fixes what it can.
- `pnpm test`: runs Jest. Add `--coverage` for the coverage report.
- `pnpm exec tsc --noEmit`: type check.

GitLab CI (`.gitlab-ci.yml`) runs the type check, ESLint and the tests with coverage.

## 🚢 Deployments

The site is deployed on Vercel: a push to `main` goes to production. Work in `dev` and bring changes into `main` through a merge request.

Vercel builds from the source and does not use the `Dockerfile`. Environment variables for production are set in the Vercel project.

When updating Node.js or pnpm, change the version in both `Dockerfile` and `.gitlab-ci.yml`.
