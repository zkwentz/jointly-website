# Jointly Website

Marketing website for the Jointly couples budgeting app.

## Pages

- **Homepage** (`/`) - App promotion and features
- **Privacy Policy** (`/privacy`) - Privacy policy
- **Terms of Service** (`/terms`) - Terms of service
- **FAQ** (`/faq`) - Frequently asked questions

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide React](https://lucide.dev/) - Icons
- [Vercel](https://vercel.com/) - Hosting

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Deployment

This site is configured for automatic deployment on Vercel:

1. Push to the main branch
2. Vercel will automatically build and deploy

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Customization

### Colors

The pink-purple gradient theme is defined in `tailwind.config.js`:

- Pink: `#ec4899`
- Purple: `#8b5cf6`

### App Store Links

Update the App Store URL in:
- `components/Header.tsx`
- `components/Footer.tsx`
- `app/page.tsx`

### Contact Emails

Update support/legal emails in:
- `app/privacy/page.tsx`
- `app/terms/page.tsx`
- `app/faq/page.tsx`
