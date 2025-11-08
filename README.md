# NP Equities Website

**Enterprise-grade marketing website** for NP Equities, a private investment platform. Built with Next.js 15, TypeScript, and Tailwind CSS. Designed to match the sophistication and professionalism of top-tier private equity firms.

---

## 🎯 Overview

This website embodies the design principles, tone, and information architecture of leading PE firms (Blackstone, KKR, Apollo, Carlyle, TPG, etc.):

- **Sober, institutional tone** with compliance-minded language
- **Editorial-grade News & Insights hub** with filters and MDX rendering
- **Case study template** for illustrative transaction examples
- **Robust design system** with Oxford Navy/Gilt Gold palette
- **Enterprise SEO**: JSON-LD, sitemap, OpenGraph, accessibility (WCAG 2.2 AA)
- **Contact form** with rate limiting and spam prevention
- **No "Team" page** in v1 (add later if needed)

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS Modules + Design Tokens |
| Content | MDX (gray-matter + next-mdx-remote) |
| Fonts | Source Serif 4 + Inter (Google Fonts) |
| Deployment | Vercel |
| Analytics | GA4 stub (privacy-respecting consent) |

---

## 📁 Project Structure

```
np-equities-website/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (fonts, metadata, Header/Footer)
│   ├── page.tsx                  # Home page
│   ├── approach/                 # Investment philosophy
│   ├── investment-themes/        # Sector focus
│   ├── insights/                 # News & Insights hub
│   │   ├── page.tsx              # Insights index with filters
│   │   ├── InsightsFilter.tsx    # Client-side filter component
│   │   └── [slug]/page.tsx       # Individual insight detail
│   ├── case-studies/             # Case studies
│   │   ├── page.tsx              # Case studies index
│   │   └── [slug]/page.tsx       # Case study detail
│   ├── contact/                  # Contact form
│   ├── legal/                    # Privacy, Terms, Disclosures
│   ├── api/contact/route.ts      # Serverless contact form handler
│   ├── sitemap.ts                # Dynamic sitemap
│   └── robots.ts                 # robots.txt
├── components/
│   ├── layout/                   # Header, Footer
│   ├── ui/                       # Reusable components (HeroStat, ValuePillars, etc.)
│   └── ui/MDXComponents.tsx      # Custom MDX component styling
├── content/
│   ├── insights/                 # MDX files for insights
│   └── case-studies/             # MDX files for case studies
├── lib/
│   └── mdx.ts                    # Utilities for loading MDX content
├── styles/
│   ├── tokens.css                # Design tokens (colors, spacing, typography)
│   └── globals.css               # Global styles + Tailwind imports
├── types/
│   └── content.ts                # TypeScript interfaces for MDX frontmatter
├── public/
│   ├── images/                   # Placeholder images (replace with actual assets)
│   └── fonts/                    # Self-hosted fonts (optional)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── vercel.json                   # Vercel configuration + security headers
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm/yarn/pnpm
- **Git** for version control

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd np-equities-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set environment variables** (optional):
   Create a `.env.local` file:
   ```bash
   NEXT_PUBLIC_SITE_URL=https://npequities.com
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

---

## 📝 Content Management

### Adding New Insights

1. Create a new `.mdx` file in `content/insights/`:
   ```mdx
   ---
   title: "Your Insight Title"
   slug: "your-insight-slug"
   summary: "Brief summary (1-2 sentences)"
   date: "2025-01-15"
   type: "Market Insight"
   tags: ["Tag1", "Tag2"]
   featured: false
   image:
     src: "/images/insights/your-image.jpg"
     alt: "Alt text"
   disclaimer: true
   ---

   Your MDX content here...
   ```

2. **Rebuild** to see changes (static generation) or use `npm run dev` for hot reload.

### Adding New Case Studies

1. Create a new `.mdx` file in `content/case-studies/`:
   ```mdx
   ---
   title: "Case Study Title"
   slug: "case-study-slug"
   sector: "Industrial Technology"
   date: "2024-06-15"
   summary: "Brief summary"
   situation: "The situation..."
   thesis: "Investment thesis..."
   value_creation:
     - "Value creation point 1"
     - "Value creation point 2"
   outcome: "The outcome..."
   image:
     src: "/images/case-studies/your-image.jpg"
     alt: "Alt text"
   disclaimer: true
   ---

   Additional detail (optional)...
   ```

### Updating Copy

- **Home page**: Edit `app/page.tsx`
- **Approach page**: Edit `app/approach/page.tsx`
- **Investment Themes**: Edit `app/investment-themes/page.tsx`
- **Legal pages**: Edit files in `app/legal/`

---

## 🎨 Design System

### Color Palette

Defined in `styles/tokens.css`:

- **Background**: `#0B1020` (Oxford Navy)
- **Surface**: `#0F152A`
- **Text**: `#E8ECEF`
- **Muted**: `#A4ACB8`
- **Accent**: `#C6A86B` (Gilt Gold—use sparingly)
- **Line**: `#252B41`

### Typography

- **Headings**: Source Serif 4 (serif), 600 weight
- **Body**: Inter (sans-serif), 400/500 weight
- **Scale**: H1 48px, H2 36px, H3 28px, Body 18px

### Spacing Scale

4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (px → converted to rem)

### Components

All components are in `components/ui/` and `components/layout/`. They use CSS Modules for scoped styling and accept TypeScript props for type safety.

---

## 🔒 Security & Compliance

- **Rate limiting** on contact form (in-memory, use Redis in production)
- **Honeypot field** for spam prevention
- **Security headers** in `vercel.json` (X-Frame-Options, CSP-ready, etc.)
- **Disclaimer components** on all editorial and case study pages
- **Privacy Policy, Terms, Disclosures** pages included

---

## 📊 SEO & Analytics

- **Metadata API**: All pages have OpenGraph and Twitter Card metadata
- **JSON-LD**: Organization schema on home page, NewsArticle on insights
- **Sitemap**: Dynamic sitemap at `/sitemap.xml`
- **Robots.txt**: Generated at `/robots.txt`
- **Cookie consent**: Lightweight banner (ready for GA4 integration)

### Adding Google Analytics (GA4)

1. Add your GA4 Measurement ID to `.env.local`:
   ```bash
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

2. Add the GA4 script to `app/layout.tsx`:
   ```tsx
   {process.env.NEXT_PUBLIC_GA_ID && (
     <>
       <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
       <Script id="google-analytics">
         {`
           window.dataLayer = window.dataLayer || [];
           function gtag(){dataLayer.push(arguments);}
           gtag('js', new Date());
           gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
         `}
       </Script>
     </>
   )}
   ```

3. Update cookie consent to initialize GA after acceptance.

---

## 🚢 Deployment (Vercel)

### Prerequisites

- A **Vercel account** ([vercel.com](https://vercel.com))
- **Git repository** (GitHub, GitLab, or Bitbucket)

### Steps

1. **Push code to GitHub** (or your preferred Git provider):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NP Equities website"
   git remote add origin https://github.com/yourusername/np-equities-website.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com) and log in
   - Click **"Add New Project"**
   - Import your GitHub repository
   - Vercel will auto-detect Next.js; accept defaults

3. **Set environment variables** (if needed):
   - In Vercel dashboard → Settings → Environment Variables
   - Add `NEXT_PUBLIC_SITE_URL=https://npequities.com`

4. **Deploy**:
   - Vercel will automatically build and deploy
   - Your site will be live at `your-project.vercel.app`

5. **Custom Domain** (see next section for Porkbun setup)

---

## 🌐 DNS Setup (Porkbun → Vercel)

See the separate **DNS Setup Guide** (`DNS_SETUP_GUIDE.md`) for detailed, step-by-step instructions with screenshots placeholders.

### Quick Summary

1. **In Vercel Dashboard**:
   - Go to your project → Settings → Domains
   - Add your custom domain (e.g., `npequities.com` and `www.npequities.com`)

2. **In Porkbun Dashboard**:
   - Go to Domain Management → DNS for your domain
   - **For apex domain (`npequities.com`)**:
     - Add **A records** pointing to Vercel IPs:
       - `76.76.19.19`
       - `76.76.21.21`
       - (Check Vercel docs for latest IPs)
   - **For www subdomain (`www.npequities.com`)**:
     - Add **CNAME record** → `cname.vercel-dns.com`

3. **Save DNS changes** (propagation takes 5-60 minutes)

4. **Verify in Vercel**: Once propagated, Vercel will auto-provision SSL (Let's Encrypt)

---

## ✅ QA Checklist

Before launch, verify:

- [ ] All internal links work (no 404s)
- [ ] Contact form submits successfully
- [ ] Insights filter by type and tag
- [ ] Mobile navigation opens/closes smoothly
- [ ] Keyboard navigation works (Tab, Enter, Esc)
- [ ] Focus states visible on all interactive elements
- [ ] Run Lighthouse audit: Performance ≥90, Accessibility ≥95, SEO ≥95
- [ ] Test on Chrome, Safari, Firefox, Edge
- [ ] Test on iOS Safari and Android Chrome
- [ ] Verify meta tags (OpenGraph, Twitter Cards) with debuggers
- [ ] Check sitemap.xml and robots.txt

---

## 🛠️ Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript type checking |

---

## 📚 Additional Documentation

- **DNS Setup Guide**: `DNS_SETUP_GUIDE.md` (detailed Porkbun → Vercel instructions)
- **Brand Guidelines**: `BRAND_GUIDELINES.md` (color, typography, imagery, tone)

---

## 🤝 Contributing

This is a private project for NP Equities. For updates or changes, contact the development team.

---

## 📄 License

Proprietary. All rights reserved by NP Equities.

---

## 🆘 Support & Contact

For technical support or questions, contact:

- **Email**: [info@npequities.com](mailto:info@npequities.com)
- **Developer**: [Your contact info]

---

**Last Updated**: January 2025
**Version**: 1.0.0
