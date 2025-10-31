# TechVerz Digital Agency - Next.js Website Template

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![License](https://img.shields.io/badge/License-Commercial-red)

**A premium, high-performance digital agency website template built with Next.js 14, featuring stunning 3D animations, modern UI, and fully responsive design.**

[🚀 View Demo](#) | [📖 Documentation](#quick-start) | [💬 Support](#support)

</div>

---

## 🎯 Perfect For

- **Digital Marketing Agencies** - Showcase services, portfolio, and case studies
- **Creative Agencies** - Display your work with style
- **Freelancers** - Professional portfolio website
- **Business Consultants** - Service-based business website
- **Startups** - Modern, conversion-focused landing pages

---

## ✨ Key Features

### 🎨 Design & UI
- **Modern Glassmorphism Design** - Beautiful frosted glass effects
- **Dark Theme** - Professional dark color scheme with gradient accents
- **Fully Responsive** - Mobile-first design that works on all devices
- **Custom Animations** - Smooth page transitions and scroll animations
- **3D Elements** - Interactive Three.js scenes and floating geometric shapes

### 🚀 Performance
- **Next.js 14 App Router** - Latest Next.js features and optimizations
- **Optimized Images** - Automatic image optimization with Next.js Image
- **Code Splitting** - Automatic code splitting for optimal performance
- **Lazy Loading** - Components loaded on demand
- **SEO Optimized** - Built-in SEO with sitemap and robots.txt

### 📄 Pages Included
- ✅ **Home Page** - Hero, Services, Stats, Portfolio Preview, Testimonials, CTA
- ✅ **Services Page** - 7 comprehensive service sections with pricing
- ✅ **Portfolio Page** - Filterable project grid with detailed case studies
- ✅ **About Page** - Company story, values, and team section
- ✅ **Contact Page** - Multi-step form with validation
- ✅ **Blog Page** - Blog listing page (ready for integration)
- ✅ **Pricing Page** - Pricing tiers and packages

### 🛠️ Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Smooth Scrolling**: Lenis
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- npm, yarn, or pnpm

### Installation

```bash
# 1. Extract the template files
# 2. Navigate to project directory
cd techverz-digital-agency

# 3. Install dependencies
npm install

# 4. Run development server
npm run dev

# 5. Open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## 📦 What's Included

```
techverz-digital-agency/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── blog/              # Blog page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio pages
│   ├── services/          # Services page
│   ├── pricing/           # Pricing page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── 3d/               # Three.js 3D components
│   ├── about/            # About page components
│   ├── contact/          # Contact components
│   ├── portfolio/         # Portfolio components
│   ├── sections/         # Home page sections
│   ├── services/         # Services components
│   └── ui/              # UI components
├── lib/                  # Utility functions
├── public/              # Static assets
├── hooks/               # Custom React hooks
└── Documentation files   # README, guides, etc.
```

---

## 🎨 Customization Guide

### 1. Branding
- **Logo**: Replace in `components/Navigation.tsx` and `components/Footer.tsx`
- **Company Name**: Search and replace "TechVerz" throughout the project
- **Colors**: Edit `tailwind.config.ts` to match your brand colors

### 2. Content
- **Services**: Update `components/services/ServiceCards.tsx`
- **Portfolio**: Edit `components/portfolio/PortfolioGrid.tsx`
- **Team**: Modify `components/about/TeamSection.tsx`
- **Contact Info**: Update `components/contact/ContactInfo.tsx`

### 3. Images
- Replace placeholder images in `public/` folder
- Use high-quality images (min 1920x1080 for hero sections)
- Optimize images before uploading (recommend WebP format)

### 4. SEO
- Update metadata in `app/layout.tsx`
- Edit page-specific metadata in individual page files
- Update `app/sitemap.ts` with your domain
- Configure `app/robots.ts`

📖 **For detailed customization instructions, see [CUSTOMIZATION.md](./CUSTOMIZATION.md)**

---

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms
- **Netlify** - See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **AWS Amplify** - See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **DigitalOcean** - See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Self-hosted** - Docker configuration included

📖 **For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**

---

## 📋 Form Integration

The contact form is currently set up with client-side validation. To integrate with a backend:

### Option 1: API Route
Create `app/api/contact/route.ts` and add your email service (SendGrid, Resend, etc.)

### Option 2: Form Service
Use services like:
- **Formspree**
- **Web3Forms**
- **EmailJS**
- **Formspark**

Update form action in `components/contact/ContactForm.tsx`

### Option 3: Database
Set up Prisma or similar ORM to store form submissions

---

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get started in 5 minutes
- **[CUSTOMIZATION.md](./CUSTOMIZATION.md)** - Detailed customization guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment instructions for all platforms

### 📦 For Sellers (Gumroad/Platforms)

- **[GUMROAD_UPLOAD_GUIDE.md](./GUMROAD_UPLOAD_GUIDE.md)** - Complete guide to upload and sell on Gumroad
- **[GUMROAD_DESCRIPTION.md](./GUMROAD_DESCRIPTION.md)** - Ready-to-use product description for listings
- **[VERCEL_DEMO_SETUP.md](./VERCEL_DEMO_SETUP.md)** - Quick guide to set up Vercel demo
- **[TEMPLATE_INFO.md](./TEMPLATE_INFO.md)** - Template information for sales platforms

---

## 🎯 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 💡 Pro Tips

1. **Development**: Use browser dev tools (F12) to inspect and debug
2. **Images**: Use WebP format for better performance
3. **Fonts**: Stick to 2-3 font families maximum
4. **Colors**: Use a consistent color palette
5. **Mobile**: Test on actual devices, not just browser resize
6. **Performance**: Run Lighthouse audit before deploying

---

## 📄 License

This is a **commercial template**. Purchase includes:

- ✅ Personal or Commercial Use
- ✅ Single Project License
- ✅ Lifetime Updates (if available)
- ✅ Email Support
- ❌ Reselling or Redistribution
- ❌ White-label Solutions
- ❌ Creating derivative templates

**For extended licensing options, please contact us.**

---

## 🆘 Support

### Getting Help
- 📧 **Email**: techverzion@gmail.com
- 💬 **Documentation**: Check the included guides
- 🐛 **Issues**: Contact us for template-specific issues

### Common Issues

**Q: Form not submitting?**
A: Configure form backend (see Form Integration section)

**Q: Images not loading?**
A: Ensure images are in `public/` folder with correct paths

**Q: 3D scene not rendering?**
A: Check browser console for errors, ensure WebGL support

**Q: Build errors?**
A: Clear `.next` and `node_modules`, reinstall dependencies

---

## 🔄 Updates & Changelog

### Version 1.0.0
- Initial release
- All pages and components included
- Full documentation
- Responsive design
- SEO optimization

---

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/)
- [Lucide Icons](https://lucide.dev/)

---

## ⭐ What You Get

- ✅ Complete source code
- ✅ All pages and components
- ✅ Full documentation
- ✅ TypeScript types
- ✅ Responsive design
- ✅ SEO optimized
- ✅ Performance optimized
- ✅ Customizable components
- ✅ Professional code structure

---

<div align="center">

**Ready to launch your digital agency website? Get started now! 🚀**

Made with ❤️ by TechVerz

</div>
