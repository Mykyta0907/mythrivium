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

## 📦 Key Features

- **Dynamic NFT Showcase**: Explore various NFT collections including 2D generative art, animated NFTs, and 3D rotatable tokens.
- **Service Listings**: Detailed information about studio services (Art creation, Development, Marketing).
- **Job Opportunities**: Explore career openings within the studio.
- **Contact Form**: Direct communication channel using SMTP (Nodemailer).
- **Adaptive Design**: Fully responsive UI with specific layouts for mobile and desktop.
- **Advanced Animations**: Smooth transitions and interactive elements powered by Framer Motion.

## 🛠️ Getting Started

### Prerequisites

- Node.js 20.x or later
- MongoDB instance (local or Atlas)
- Email account for SMTP (Gmail recommended)
- Cloudinary account

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://gitlab.com/mykyta0907/mythrivium.git
   cd mythrivium
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory and add the following:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   MONGODB_DB=mythrivium
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_specific_password
   CLOUDINARY_URL=your_cloudinary_url
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open the app**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## 📂 Project Structure

- `src/app/`: Next.js App Router (pages and API routes).
- `src/components/`: Reusable UI components (Shared and Feature-specific).
- `src/helper/`: Utility functions (DB connection, Cloudinary, etc.).
- `src/hooks/`: Custom React hooks.
- `src/schemas/`: Zod validation schemas.
- `src/styles/`: Global styles and SCSS variables.
- `src/types/`: TypeScript interfaces and type definitions.
- `src/constants/`: Static data and configuration.

## 📜 Scripts

- `npm run dev`: Starts development server with linting.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint:fix`: Runs ESLint and fixes auto-fixable issues.
- `npx tsc --noEmit`: Performs TypeScript type checking.


