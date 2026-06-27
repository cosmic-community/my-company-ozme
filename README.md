# My Company

![App Preview](https://imgix.cosmicjs.com/193c83b0-725c-11f1-a87f-d72293b1048a-autopilot-photo-1500648767791-00dcc994a43e-1782587531053.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive professional services company website built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Showcase your services, introduce your team, highlight case studies, and let client testimonials build trust — all powered dynamically by your existing Cosmic content.

## Features

- 🏠 **Stunning Homepage** with hero, featured services, team preview, case studies, and testimonials
- 🛠️ **Services Pages** — listing and detail pages for each service offered
- 👥 **Team Members** — meet the team with photos, bios, and job titles
- 📊 **Case Studies** — in-depth project showcases with results and related services
- 💬 **Testimonials** — client quotes displayed beautifully throughout the site
- 📱 **Fully Responsive** design that looks great on all devices
- ⚡ **Server Components** for fast, SEO-friendly rendering
- 🎨 **Modern UI** built with Tailwind CSS and the Inter font

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a4020313086531a9e5749af&clone_repository=6a40213d3086531a9e5749ec)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials.
>
> User instructions: A company website with services, team members, case studies, and testimonials"

### Code Generation Prompt

> Build a Next.js application for a company website called "My Company". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A company website with services, team members, case studies, and testimonials

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) — headless CMS
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing the content types: `services`, `team-members`, `case-studies`, `testimonials`

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Create a `.env.local` file with your Cosmic credentials (see below)
4. Run the development server:
   ```bash
   bun run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

Fetching all services:

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const services = response.objects
```

Fetching a single case study with connected objects:

```typescript
const response = await cosmic.objects
  .findOne({ type: 'case-studies', slug })
  .depth(1)

const caseStudy = response.object
```

## Cosmic CMS Integration

This app reads from four Cosmic object types:

- **services** — name, icon, summary, description, featured_image
- **team-members** — name, job_title, bio, photo, email
- **case-studies** — title, client_name, summary, content, results, featured_image, related_services, team_members
- **testimonials** — quote, client_name, role_company, photo, related_service

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with the `depth` parameter to resolve connected objects.

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add your environment variables in the project settings
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Add environment variables
4. Set build command to `bun run build`
5. Deploy

<!-- README_END -->