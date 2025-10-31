# 🚀 Vercel Demo Setup - Quick Guide

This guide will help you quickly deploy your template to Vercel for a live demo to share on Gumroad.

---

## ⚡ Quick Steps (5 Minutes)

### 1. Push to GitHub

```bash
# If not already a git repo
git init
git add .
git commit -m "Initial commit"

# Create repository on GitHub.com first, then:
git remote add origin https://github.com/yourusername/techverz-template.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Click **"Deploy"** (default settings work!)

### 3. Get Your Demo URL

- Vercel will provide: `https://your-project-name.vercel.app`
- Or customize domain in Settings → Domains

### 4. Update Demo URLs in Code

Update these files with your Vercel URL:

**`app/sitemap.ts`:**
```typescript
const baseUrl = 'https://your-project-name.vercel.app';
```

**`app/robots.ts`:**
```typescript
const baseUrl = 'https://your-project-name.vercel.app';
```

Commit and push - Vercel auto-deploys!

---

## 🔧 Configuration Details

### Build Settings (Auto-detected by Vercel)

- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`

### Environment Variables (Optional)

If needed, add in Vercel Dashboard → Settings → Environment Variables:
- `NEXT_PUBLIC_SITE_URL` = `https://your-project-name.vercel.app`
- Other variables as needed

### Custom Domain (Optional)

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Click "Add Domain"
3. Enter your domain (e.g., `techverz-demo.com`)
4. Follow DNS configuration instructions
5. Update site URLs in code

---

## ✅ Pre-Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] All pages working locally (`npm run dev`)
- [ ] No build errors (`npm run build`)
- [ ] Images loading correctly
- [ ] Forms working (or showing placeholder)
- [ ] Mobile responsive
- [ ] No console errors

---

## 🐛 Common Issues

### Build Fails

1. Check Node.js version (18+)
2. Clear `.next` and `node_modules`
3. Check for TypeScript errors
4. Verify all imports are correct

### Images Not Loading

1. Ensure images are in `public/` folder
2. Use `/image.jpg` not `./image.jpg`
3. Check image paths in components

### 3D Scene Not Rendering

1. Check browser console for errors
2. Verify WebGL support in browser
3. Check Three.js imports

### Form Not Submitting

1. This is expected for demo (no backend)
2. Add note in Gumroad description
3. Or set up simple form service (Formspree, etc.)

---

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update demo"
git push

# Vercel auto-deploys! ✨
```

---

## 📱 Test Your Demo

Before sharing on Gumroad:

- [ ] Test on desktop (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile (iOS Safari, Chrome Mobile)
- [ ] Test all navigation links
- [ ] Check all pages load
- [ ] Verify animations work
- [ ] Check mobile menu
- [ ] Test contact form (or verify placeholder)
- [ ] Check loading speed
- [ ] Verify SEO metadata

---

## 🔗 Add to Gumroad

In your Gumroad listing:

1. **Preview Link Section:**
   ```
   🎯 Live Demo: https://your-project-name.vercel.app
   
   Experience the template with all features, animations, and pages.
   ```

2. **Add button/link** to description:
   ```markdown
   **[👉 View Live Demo](https://your-project-name.vercel.app)**
   ```

---

## 💡 Pro Tips

1. **Keep Demo Updated**
   - Push updates regularly
   - Fix bugs quickly
   - Keep in sync with template

2. **Monitor Performance**
   - Check Vercel Analytics
   - Optimize if needed
   - Ensure fast loading

3. **Custom Domain**
   - More professional
   - Better for SEO
   - Easy to remember

4. **Branch Previews**
   - Use Vercel preview deployments
   - Test changes before merging
   - Share previews for feedback

---

## 📊 Vercel Dashboard

Monitor your demo:
- **Deployments** - View deployment history
- **Analytics** - Track visitors (optional)
- **Logs** - Debug issues
- **Settings** - Configure project

---

## 🎉 You're Done!

Your demo is live and ready to share on Gumroad!

**Demo URL:** `https://your-project-name.vercel.app`

Add this to your Gumroad listing and you're all set! 🚀

