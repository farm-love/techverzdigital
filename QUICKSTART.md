# 🚀 Quick Start Guide

Get your TechVerz Digital Agency website up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Code editor (VS Code recommended)

## Step 1: Installation (2 minutes)

```bash
# Navigate to project directory
cd techverz-digital-agency

# Install dependencies
npm install

# This will install all required packages including:
# - Next.js 14
# - React 18
# - Tailwind CSS
# - Framer Motion
# - Three.js
# - And more...
```

## Step 2: Run Development Server (30 seconds)

```bash
npm run dev
```

Your site will be available at: **http://localhost:3000**

## Step 3: Customize (2 minutes)

### Quick Wins - Change These First:

1. **Company Name & Logo**
   - File: `components/Navigation.tsx` and `components/Footer.tsx`
   - Change "TechVerz" to your company name

2. **Contact Information**
   - File: `components/contact/ContactInfo.tsx`
   - Update email, phone, and address

3. **Social Media Links**
   - File: `components/Footer.tsx`
   - Update all social media URLs

4. **Hero Headline**
   - File: `components/sections/HeroSection.tsx`
   - Customize the main headline and subheadline

## What You Get Out of the Box

### ✅ Pages
- **Home** - Hero, Services, Stats, Portfolio Preview, Testimonials
- **Services** - 7 service pages with detailed information
- **Portfolio** - Filterable project grid with case studies
- **About** - Company story, values, team profiles
- **Contact** - Multi-step form with validation

### ✅ Features
- 🎨 3D animated hero background
- ⚡ Smooth scrolling (Lenis)
- 🎭 Page transitions (Framer Motion)
- 📱 Fully responsive design
- 🔍 SEO optimized
- ♿ Accessible (ARIA labels)
- 🎯 Performance optimized

## Common Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build           # Build for production
npm start               # Start production server

# Code Quality
npm run lint            # Run ESLint
```

## File Structure Overview

```
app/                    # Pages and routes
├── page.tsx           # Home page
├── services/          # Services page
├── portfolio/         # Portfolio page
├── about/             # About page
└── contact/           # Contact page

components/            # React components
├── sections/          # Home page sections
├── services/          # Service components
├── portfolio/         # Portfolio components
├── contact/           # Contact components
├── about/             # About components
├── 3d/               # Three.js components
├── Navigation.tsx     # Main navigation
└── Footer.tsx         # Footer

lib/                   # Utilities
└── utils.ts          # Helper functions
```

## Customization Priority List

### 🔴 Critical (Do First)
1. Update contact information
2. Change company name/logo
3. Update social media links
4. Replace placeholder images
5. Customize hero headline

### 🟡 Important (Do Next)
1. Add your services
2. Add your portfolio projects
3. Update team members
4. Customize about page
5. Update pricing

### 🟢 Optional (Nice to Have)
1. Adjust colors in Tailwind config
2. Change fonts
3. Modify animations
4. Add more pages
5. Integrate analytics

## Testing Checklist

Before launching, test:

- [ ] All navigation links work
- [ ] Contact form submits successfully
- [ ] Mobile responsive on phone/tablet
- [ ] Images load properly
- [ ] No console errors
- [ ] Forms validate correctly
- [ ] Social links point to correct URLs
- [ ] SEO meta tags are correct

## Next Steps

1. **Customize Content** - See `CUSTOMIZATION.md` for detailed guide
2. **Deploy** - See `DEPLOYMENT.md` for deployment instructions
3. **Connect Form** - Set up email service for contact form
4. **Add Analytics** - Integrate Google Analytics or similar
5. **SEO** - Submit sitemap to Google Search Console

## 🆘 Troubleshooting

### Dev server won't start
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

### Images not loading
- Check image paths in components
- Ensure images are in `public/` folder
- Configure image domains in `next.config.mjs`

### 3D scene not rendering
- Check browser console for errors
- Ensure WebGL is supported in browser
- Try a different browser (Chrome/Firefox recommended)

### Styles look broken
```bash
# Rebuild Tailwind
npm run dev
```

## 📚 Learn More

- Read `README.md` for complete documentation
- Check `CUSTOMIZATION.md` for customization guide
- See `DEPLOYMENT.md` for deployment instructions

## 💡 Pro Tips

1. **Development**: Use browser dev tools (F12) to inspect and debug
2. **Images**: Use WebP format for better performance
3. **Fonts**: Stick to 2-3 font families maximum
4. **Colors**: Use a consistent color palette
5. **Mobile**: Test on actual devices, not just browser resize
6. **Performance**: Run Lighthouse audit before deploying

## 🎉 You're All Set!

Your website is ready to customize and deploy. If you run into issues:

1. Check the documentation files
2. Search existing issues
3. Create a new issue with details

Happy building! 🚀

---

**Time to first customization: ~5 minutes**
**Time to deployment: ~30 minutes**

