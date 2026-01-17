# Pamela Cytron Website

A high-end, professional website for Pamela Cytron, a global investor and strategic super-connector in Fintech and WealthTech.

## Features

- **Brand Identity**: "The Lilac Executive" color palette with interconnected grid motif
- **Responsive Design**: Optimized for all devices
- **SEO Optimized**: Complete metadata, Open Graph, and Twitter card tags
- **Section Structure**:
  - Hero Section
  - About (The Why)
  - Ecosystem (Fintech, WealthTech, Data Innovation)
  - Services
  - Podcasts
  - Image Gallery
  - Associations (Companies & Cities)
  - Connector's Hub
  - LinkedIn Integration (stubbed for future posts)
  - Join Network CTA
  - Strategic Inquiry Form
  - Footer

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Fonts**: Playfair Display (serif) + Inter (sans-serif)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Deployment

This project is configured for deployment on Netlify.

### Netlify Deployment

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Deploy

Or use the Netlify CLI:

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Customization

### Placeholder Content

The following sections contain placeholder content that should be replaced:

- **Podcasts**: Update podcast data in `components/PodcastsSection.tsx`
- **Gallery**: Replace placeholder images in `public/gallery/` with actual images
- **Associations**: Update companies and cities in `components/AssociationsSection.tsx`
- **LinkedIn Posts**: Add LinkedIn post embed URLs in `components/LinkedInSection.tsx` when available

### Colors

The brand colors are defined in `tailwind.config.ts` and `app/globals.css`:

- Charcoal: `#2F2F2F`
- Navy: `#0A1929`
- Lilac: `#C77DFF`
- Lavender: `#E0C3FF`

### Form Submission

The Strategic Inquiry form is currently frontend-only. To enable form submission:

1. Create an API route in `app/api/contact/route.ts`
2. Update `components/StrategicInquirySection.tsx` to handle form submission

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── EcosystemSection.tsx
│   ├── ServicesSection.tsx
│   ├── PodcastsSection.tsx
│   ├── GallerySection.tsx
│   ├── AssociationsSection.tsx
│   ├── ConnectorsHubSection.tsx
│   ├── LinkedInSection.tsx
│   ├── CTASection.tsx
│   ├── StrategicInquirySection.tsx
│   └── Footer.tsx
├── public/
│   └── gallery/            # Gallery images
└── ...
```

## License

Private project for Pamela Cytron.
