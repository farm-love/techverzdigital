# Customization Guide

This guide will help you customize the TechVerz Digital Agency website to match your brand.

## 🎨 Branding

### Colors

Edit `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      // Primary color (Blue shades)
      primary: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        // ... customize all shades
        900: '#0c4a6e',
      },
      // Accent color (Purple/Pink shades)
      accent: {
        50: '#fdf4ff',
        // ... customize all shades
        900: '#701a75',
      },
    },
  },
}
```

**Tip**: Use tools like [UI Colors](https://uicolors.app/) to generate color palettes.

### Logo

1. Create or export your logo as SVG
2. Replace the text logo in `components/Navigation.tsx`:

```tsx
<Link href="/" className="flex items-center">
  <Image
    src="/logo.svg"
    alt="Your Company"
    width={150}
    height={40}
  />
</Link>
```

3. Add your logo file to the `public` folder

### Fonts

Update fonts in `app/layout.tsx`:

```typescript
import { YourFont, AnotherFont } from "next/font/google";

const yourFont = YourFont({
  subsets: ["latin"],
  variable: "--font-your-font"
});
```

Then update Tailwind config to use your fonts.

## 📝 Content

### Home Page

#### Hero Section
Edit `components/sections/HeroSection.tsx`:
- Main headline
- Subheadline
- CTA button text and links
- Stats (projects, clients, experience)

#### Services
Edit `components/sections/ServicesOverview.tsx`:
- Service titles and descriptions
- Icons (from Lucide React)
- Links to service pages

#### Stats
Edit `components/sections/StatsSection.tsx`:
- Update numbers
- Change labels
- Modify descriptions

### Services Page

Edit `components/services/ServiceCards.tsx`:

```typescript
const services = [
  {
    id: 'your-service',
    icon: YourIcon,
    title: 'Your Service Name',
    tagline: 'Your Tagline',
    description: 'Your description...',
    gradient: 'from-blue-500 to-cyan-500',
    features: [
      'Feature 1',
      'Feature 2',
      // ...
    ],
    process: [
      'Step 1',
      'Step 2',
      // ...
    ],
  },
  // Add more services
];
```

#### Pricing
Edit `components/services/ServicePricing.tsx`:
- Plan names
- Prices
- Features included
- Popular plan badge

### Portfolio Page

Edit `components/portfolio/PortfolioGrid.tsx`:

```typescript
const portfolioItems = [
  {
    id: 1,
    title: 'Your Project Name',
    category: 'Category',
    image: '/path/to/image.jpg',
    tags: ['Tag1', 'Tag2'],
    stats: { metric1: 'value1', metric2: 'value2' },
    description: 'Project description...',
    challenge: 'What was the challenge?',
    solution: 'How did you solve it?',
    results: ['Result 1', 'Result 2'],
  },
  // Add more projects
];
```

#### Categories
Update the categories filter:

```typescript
const categories = [
  'All',
  'Your Category 1',
  'Your Category 2',
  // ...
];
```

### About Page

#### Company Story
Edit `components/about/AboutStory.tsx`:
- Mission statement
- Vision statement
- Company history

#### Team Members
Edit `components/about/TeamSection.tsx`:

```typescript
const team = [
  {
    name: 'Team Member Name',
    role: 'Position',
    image: '/team/member.jpg',
    bio: 'Short bio...',
    social: {
      linkedin: 'https://linkedin.com/in/profile',
      twitter: 'https://twitter.com/profile'
    },
  },
  // Add more team members
];
```

#### Core Values
Edit `components/about/ValuesSection.tsx` to update your company values.

### Contact Page

#### Contact Information
Edit `components/contact/ContactInfo.tsx`:

```typescript
const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your@email.com',
    link: 'mailto:your@email.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    link: 'tel:+15551234567',
  },
  // Update other contact details
];
```

#### Form Fields
Edit `components/contact/ContactForm.tsx` to:
- Add/remove fields
- Change service options
- Update budget ranges
- Modify validation rules

## 🖼️ Images

### Image Sources

1. **High Quality**: Use images at least 1920x1080 for hero sections
2. **Optimization**: Convert to WebP format
3. **Naming**: Use descriptive names (hero-bg.webp, service-photo-editing.jpg)

### Replace Placeholder Images

Current placeholders use Unsplash. Replace with your images:

1. Add images to `public/images/` folder
2. Update image paths in components:

```tsx
// Before
image: 'https://images.unsplash.com/...'

// After
image: '/images/your-image.jpg'
```

### Image Optimization

Use the Next.js Image component (already implemented):

```tsx
<Image
  src="/images/your-image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority={false} // Set to true for above-fold images
/>
```

## 🔗 Links & Navigation

### Navigation Menu
Edit `components/Navigation.tsx`:

```typescript
const navItems = [
  { name: 'Your Page', href: '/your-page' },
  // Add or remove items
];
```

### Footer
Edit `components/Footer.tsx`:
- Update footer links
- Modify social media links
- Change newsletter signup

### Social Media
Update all social media links:

```typescript
const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/yourpage' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/yourpage' },
  // ...
];
```

## 🎭 Animations

### Disable 3D Background

If you want to disable the 3D hero background:

In `components/sections/HeroSection.tsx`:

```tsx
// Comment out or remove:
// <Scene3D />
```

### Adjust Animation Speed

Edit animation durations in component files:

```tsx
// Before
transition={{ duration: 0.6 }}

// After (slower)
transition={{ duration: 1.2 }}
```

### Change Scroll Behavior

Edit `components/SmoothScroll.tsx`:

```typescript
lenis = new Lenis({
  duration: 1.2,  // Change scroll speed
  easing: (t) => ..., // Change easing function
});
```

## 🎨 Styling

### Background Patterns

Change gradient backgrounds:

```tsx
className="bg-gradient-to-b from-gray-900 via-black to-gray-900"
```

### Card Styles

Global card styles in `app/globals.css`:

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Button Styles

Customize button styles:

```tsx
className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full"
```

## 📱 Mobile Responsiveness

The site is already mobile-responsive, but you can adjust breakpoints:

```tsx
// Tailwind breakpoints
className="text-base md:text-lg lg:text-xl"
```

Standard breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🔧 Advanced Customization

### Add New Pages

1. Create new folder in `app/`:
```bash
app/your-page/page.tsx
```

2. Add metadata:
```tsx
export const metadata = {
  title: 'Your Page | TechVerz',
  description: 'Your description',
};
```

3. Add to navigation menu

### Custom Components

Create components in `components/` folder:

```tsx
// components/YourComponent.tsx
'use client';

export function YourComponent() {
  return (
    <div>Your component</div>
  );
}
```

### Add Animation Variants

```tsx
const variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

<motion.div
  variants={variants}
  initial="hidden"
  animate="visible"
/>
```

## 🧪 Testing Your Changes

After customization:

1. Run development server:
```bash
npm run dev
```

2. Test on multiple browsers
3. Test on mobile devices
4. Run Lighthouse audit
5. Check for console errors

## 💡 Tips

- Keep consistent spacing and sizing
- Maintain color palette consistency
- Test changes on mobile devices
- Optimize images before adding
- Keep animations subtle and purposeful
- Ensure text has good contrast ratios
- Test loading states

## 📚 Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Next.js Docs](https://nextjs.org/docs)
- [Lucide Icons](https://lucide.dev/)
- [UI Color Generator](https://uicolors.app/)

---

Need help? Check the main README or create an issue.

