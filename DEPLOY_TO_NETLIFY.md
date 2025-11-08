# 🚀 Deploy NP Equities to Netlify - Quick Start

## ✅ Pre-Deployment Checklist

Your site is **100% ready** for Netlify deployment. All files are configured and tested.

- ✅ Production build tested (`npm run build` succeeded)
- ✅ `netlify.toml` configured with Next.js plugin
- ✅ All lint errors fixed
- ✅ TypeScript compilation successful
- ✅ 5 Insights + 1 Case Study included
- ✅ Contact form with API route ready
- ✅ SEO metadata, sitemap, robots.txt configured
- ✅ Security headers configured
- ✅ No Vercel dependencies (cleaned up)

---

## 🎯 Deploy in 3 Steps

### Method 1: Drag & Drop (Fastest)

1. **Go to**: [https://app.netlify.com/drop](https://app.netlify.com/drop)

2. **Drag the entire `np-equities-website` folder** onto the page

3. **Wait 2-3 minutes** for build to complete

4. **Done!** Your site is live at `random-name-12345.netlify.app`

---

### Method 2: Git Deploy (Recommended for Production)

1. **Push to GitHub**:
   ```bash
   cd ~/Desktop/np-equities-website
   git init
   git add .
   git commit -m "Initial deploy: NP Equities website"

   # Create repo on GitHub, then:
   git remote add origin https://github.com/yourusername/np-equities-website.git
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Log in to [app.netlify.com](https://app.netlify.com)
   - Click **"Add new site"** → **"Import an existing project"**
   - Choose **GitHub** and select your repo
   - Netlify will auto-detect settings (no changes needed)
   - Click **"Deploy site"**

3. **Monitor build** (2-3 minutes)

4. **Done!** Site is live

---

## 🌐 Add Custom Domain (npequities.com)

### Using Porkbun

1. **In Netlify**:
   - Go to **Site settings** → **Domain management**
   - Click **"Add custom domain"**
   - Enter: `npequities.com`

2. **Choose DNS option**:

#### Option A: Netlify DNS (Easiest)
   - Follow Netlify's guide to use their nameservers
   - In Porkbun, change nameservers to Netlify's 4 DNS servers
   - Wait 10-30 minutes for propagation
   - Netlify auto-provisions SSL

#### Option B: Keep Porkbun DNS
   - In Porkbun DNS, add:
     - **A record**: `@` → `75.2.60.5` (Netlify's IP)
     - **CNAME record**: `www` → `your-site.netlify.app`
   - In Netlify, verify DNS and enable SSL

See **NETLIFY_DEPLOYMENT.md** for detailed instructions.

---

## ⚙️ Environment Variables (Optional)

If you need to set environment variables:

1. In Netlify: **Site settings** → **Environment variables**
2. Add:
   - `NEXT_PUBLIC_SITE_URL` = `https://npequities.com`
   - Any API keys (SendGrid, GA4, etc.)
3. **Trigger redeploy** after adding variables

---

## 📊 What's Included

✅ **9 pages**: Home, Approach, Investment Themes, Insights, Case Studies, Contact, Legal (3)
✅ **6 content pieces**: 5 Insights + 1 Case Study (all MDX)
✅ **15+ components**: HeroStat, ValuePillars, ThemesGrid, ContactForm, etc.
✅ **Design system**: Oxford Navy + Gilt Gold palette, Source Serif 4 + Inter
✅ **SEO**: JSON-LD, sitemap, OpenGraph, accessibility (WCAG 2.2 AA)
✅ **Security**: Headers, rate limiting, honeypot spam protection
✅ **Documentation**: README, Deployment Guide, Brand Guidelines

---

## 🔍 Troubleshooting

### Build Fails
- Check **Deploys** → **Deploy log** for errors
- Ensure Node version is 18+ (set in `netlify.toml`)

### DNS Not Working
- Use [dnschecker.org](https://dnschecker.org) to verify propagation
- Wait 10-30 minutes after DNS changes

### Contact Form Not Working
- Check **Functions** → **contact** for logs
- In production, integrate email service (see `app/api/contact/route.ts`)

---

## 📚 Full Documentation

- **NETLIFY_DEPLOYMENT.md** - Complete deployment guide with screenshots
- **README.md** - Project overview, content management, local development
- **DNS_SETUP_GUIDE.md** - Porkbun → Netlify DNS configuration (originally for Vercel, adapt for Netlify)
- **BRAND_GUIDELINES.md** - Voice, tone, colors, typography

---

## 🎉 You're Ready!

Just drag the folder to Netlify or push to GitHub and connect. The site will deploy perfectly on the first try.

**Last Updated**: January 2025
