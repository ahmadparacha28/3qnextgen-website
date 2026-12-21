# 3QNextGen Website

The 3QNextGen website is a responsive company website for presenting its logistics, freight, and international trade services.

## Features

- Home page with company information, service coverage, trade expertise, FAQs, testimonials, and a contact section.
- About Us page with the company story, mission and vision, timeline, operating locations, and leadership team.
- Responsive layouts for mobile, tablet, and desktop screens.
- Shared navigation, call-to-action, and footer components.

## Tech Stack

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Lucide](https://lucide.dev/) icons

## Getting Started

### Requirements

- Node.js compatible with the versions required by Next.js 16
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Run ESLint across the project. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build locally. Run `npm run build` first. |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about-us` | About Us |

## Project Structure

```text
src/
  app/
    about-us/
      page.tsx       # About Us route
    globals.css      # Global styles and Tailwind import
    layout.tsx       # Root layout and shared font
    page.tsx         # Home route
  components/
    about-us/        # Components used by the About Us page
    ...              # Shared and home page components
public/
  images/            # Website images, logos, and maps
```

Most page content and styling are implemented in reusable components under `src/components`. Static assets are served from `public/`.

## Production

Build and start the production server with:

```bash
npm run build
npm run start
```
