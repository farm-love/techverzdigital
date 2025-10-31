# Deployment Guide

This guide will help you deploy your TechVerz Digital Agency website to various platforms.

## 🚀 Quick Deploy to Vercel (Recommended)

Vercel is the recommended platform as it's built by the creators of Next.js and provides the best performance and developer experience.

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Manual Deployment

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Deploy to Production**
```bash
vercel --prod
```

### Environment Variables in Vercel

1. Go to your project settings in Vercel
2. Navigate to "Environment Variables"
3. Add your variables:
   - `NEXT_PUBLIC_SITE_URL`
   - `EMAIL_API_KEY` (if using email service)
   - Any other custom variables

## 📦 Deploy to Netlify

### Using Netlify CLI

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login**
```bash
netlify login
```

3. **Initialize**
```bash
netlify init
```

4. **Deploy**
```bash
netlify deploy --prod
```

### Build Settings

- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Functions directory**: Leave empty

### netlify.toml Configuration

Create a `netlify.toml` file:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

## 🐳 Docker Deployment

### Dockerfile

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Build and Run

```bash
# Build
docker build -t techverz-digital .

# Run
docker run -p 3000:3000 techverz-digital
```

## ☁️ AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Connect your Git repository

2. **Build Settings**
   - Build command: `npm run build`
   - Output directory: `.next`

3. **Environment Variables**
   - Add your environment variables in the Amplify console

## 🌊 DigitalOcean App Platform

1. **Create New App**
   - Connect your GitHub/GitLab repository

2. **Configure Build**
   - Build Command: `npm run build`
   - Run Command: `npm start`

3. **Environment Variables**
   - Add variables in the app settings

## 🔧 Pre-Deployment Checklist

Before deploying to production, make sure to:

- [ ] Update site URL in `app/sitemap.ts` and `app/robots.ts`
- [ ] Replace placeholder images with real images
- [ ] Update contact information in `components/Footer.tsx` and `components/contact/ContactInfo.tsx`
- [ ] Set up environment variables
- [ ] Configure email service for contact form
- [ ] Test all forms and links
- [ ] Run lighthouse audit
- [ ] Optimize images (convert to WebP)
- [ ] Update social media links
- [ ] Configure custom domain
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Test on mobile devices
- [ ] Set up SSL certificate (usually automatic)

## 📊 Analytics Setup

### Google Analytics

1. Get your GA4 Measurement ID
2. Add to `app/layout.tsx`:

```tsx
import Script from 'next/script';

// In your layout component
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_ID}');
  `}
</Script>
```

### Vercel Analytics

Simply install:
```bash
npm install @vercel/analytics
```

Then add to `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

// Add <Analytics /> component
```

## 🔒 Security Best Practices

1. **Environment Variables**
   - Never commit `.env.local` to Git
   - Use platform-specific secret management

2. **Headers**
   - Configure security headers in `next.config.mjs`

3. **CORS**
   - Configure API routes with proper CORS settings

4. **Rate Limiting**
   - Implement rate limiting for contact forms
   - Use services like Upstash or Redis

## 🚀 Performance Tips

1. **Image Optimization**
   - Use Next.js Image component
   - Serve images in WebP format
   - Use appropriate image sizes

2. **Code Splitting**
   - Use dynamic imports for heavy components
   - Lazy load non-critical resources

3. **Caching**
   - Configure proper cache headers
   - Use CDN for static assets

4. **Monitoring**
   - Set up error tracking (Sentry)
   - Monitor Core Web Vitals
   - Use Vercel Analytics or similar

## 📝 Post-Deployment

After successful deployment:

1. Test all pages and features
2. Submit sitemap to Google Search Console
3. Test contact form
4. Check mobile responsiveness
5. Run Lighthouse audit
6. Monitor analytics
7. Set up uptime monitoring

## 🆘 Troubleshooting

### Build Fails

1. Check Node.js version (18+)
2. Clear `.next` folder and `node_modules`
3. Run `npm install` again
4. Check for TypeScript errors

### Images Not Loading

1. Check image URLs
2. Configure image domains in `next.config.mjs`
3. Verify file paths

### 3D Elements Not Rendering

1. Check browser console for errors
2. Verify Three.js is properly installed
3. Test on different browsers

## 📞 Support

For deployment issues:
- Vercel: [vercel.com/support](https://vercel.com/support)
- Netlify: [netlify.com/support](https://netlify.com/support)
- Next.js: [nextjs.org/docs](https://nextjs.org/docs)

---

Good luck with your deployment! 🚀

