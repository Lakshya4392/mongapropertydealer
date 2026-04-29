# MongoProperty - Next.js Property Dealer Template

A modern, minimal, and responsive property dealer website built with Next.js 15, TypeScript, Tailwind CSS v4, and Lucide icons.

## Features

- 🏠 Property listings with filtering and search
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🌓 Dark mode support with next-themes
- ⚡ Fast static generation (SSG)
- 🎨 Clean, modern UI with Tailwind CSS
- 📸 Image gallery with Next.js Image optimization
- 📞 Contact form with validation
- 👤 About page with team showcase
- 🔍 SEO-optimized pages with metadata

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Theming**: next-themes
- **Image Optimization**: next/image

## Quick Start

1. **Clone and install**

```bash
npm install
```

2. **Run the development server**

```bash
npm run dev
```

3. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
mongapropertydealer/
├── app/
│   ├── about/
│   │   └── page.tsx        # About us page
│   ├── contact/
│   │   └── page.tsx        # Contact form page
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # Theme & context providers
│   └── properties/
│       ├── page.tsx        # Property listings with filters
│       └── [id]/
│           └── page.tsx    # Single property detail
├── components/
│   ├── layout/
│   │   ├── header.tsx      # Site header with navigation
│   │   └── footer.tsx      # Site footer
│   ├── property/
│   │   ├── property-card.tsx   # Individual property card
│   │   ├── property-grid.tsx   # Grid layout for properties
│   │   └── property-filters.tsx # Filter sidebar
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── badge.tsx
│   │   └── textarea.tsx
│   └── theme-toggle.tsx    # Dark mode toggle
├── lib/
│   ├── data.ts             # Mock property data
│   └── utils.ts            # Utility functions (cn)
├── types/
│   └── property.ts         # TypeScript interfaces
├── tailwind.config.ts      # Tailwind CSS configuration
└── next.config.ts          # Next.js configuration
```

## Customization

### Update Property Data

Edit `lib/data.ts` to add your own properties. The `properties` array contains objects with the following structure:

```typescript
interface Property {
  id: string;
  title: string;
  description: string;
  type: "apartment" | "villa" | "plot" | "commercial" | "house";
  price: number;
  currency: string;
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: "sqft" | "sqm" | "acres";
  images: string[];
  featured: boolean;
  status: "available" | "sold" | "rented";
  agent: { name: string; phone: string; email: string };
  amenities: string[];
  createdAt: string;
}
```

### Update Brand Information

- **Site title/description**: Edit `metadata` in `app/layout.tsx`
- **Footer links**: Edit `footerLinks` in `components/layout/footer.tsx`
- **Navigation**: Edit the `navigation` array in `components/layout/header.tsx`
- **Colors**: Modify CSS variables in `app/globals.css` (light/dark themes)

### Replace Images

- Add your own images to the `public/` folder and reference them with `/image-name.jpg`
- Or use external image URLs (Unsplash works, see next.config.ts for allowed hosts)

### Connect a Real Backend

Replace the mock data in `lib/data.ts` with API calls to your backend:

```typescript
// Example: fetch from your API
async function getProperties(): Promise<Property[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/properties`);
  return res.json();
}
```

## Styling

The template uses Tailwind CSS v4 with a custom color system based on CSS variables. Colors are defined in `app/globals.css` under `:root` (light) and `.dark` (dark) selectors.

Key color tokens:
- `primary` - Main accent color
- `secondary` - Secondary elements
- `muted` - Subtle backgrounds
- `accent` - Highlighted elements
- `destructive` - Error states

## Adding More UI Components

The template includes basic UI components (Button, Card, Input, etc.) in `components/ui/`. To add more shadcn-style components:

1. Create a new file in `components/ui/`
2. Use the established pattern with `cn()` utility
3. Define variants using Tailwind's class merging

## Dark Mode

Dark mode is handled by `next-themes`. The toggle is already implemented in the header. The color scheme is defined in `app/globals.css`.

## Images

External images from Unsplash are allowed by default. To add more external image domains, update `next.config.ts`:

```typescript
images: {
  remotePatterns: [
    { protocol: "https", hostname: "images.unsplash.com" },
    { protocol: "https", hostname: "your-domain.com" },
  ],
}
```

## License

MIT. Feel free to use this template for personal or commercial projects.

## Credits

Built with Next.js, Tailwind CSS, and Lucide icons. Property images courtesy of Unsplash.
