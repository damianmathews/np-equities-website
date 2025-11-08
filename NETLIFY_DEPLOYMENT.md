# Netlify Deployment Guide - NP Equities

Complete guide to deploying the NP Equities website to **Netlify** with custom domain setup (Porkbun).

---

## 🚀 Quick Start (Drag & Drop)

The **fastest** way to deploy:

1. **Build the project locally**:
   ```bash
   npm run build
   ```

2. **Drag & drop** the entire `np-equities-website` folder to:
   - [https://app.netlify.com/drop](https://app.netlify.com/drop)

3. Netlify will automatically:
   - Detect Next.js
   - Install dependencies
   - Build the site
   - Deploy it

4. Your site will be live at: `random-name-12345.netlify.app`

---

## 📦 Method 1: Git Deploy (Recommended)

### Prerequisites

- **GitHub/GitLab/Bitbucket** account
- **Netlify** account ([https://app.netlify.com](https://app.netlify.com))

### Steps

#### 1. Push to Git

```bash
cd np-equities-website

# Initialize Git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: NP Equities website"

# Create repo on GitHub, then:
git remote add origin https://github.com/yourusername/np-equities-website.git
git branch -M main
git push -u origin main
```

#### 2. Connect to Netlify

1. Log in to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose your Git provider (GitHub/GitLab/Bitbucket)
4. Select the `np-equities-website` repository
5. Netlify will auto-detect Next.js and configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Plugin**: `@netlify/plugin-nextjs` (auto-installed)

6. Click **"Deploy site"**

#### 3. Monitor Build

- Netlify will install dependencies and build
- Build takes 2-4 minutes
- Check **"Deploys"** tab for logs if errors occur

#### 4. Site is Live!

- Your site will be at: `random-name-12345.netlify.app`
- Proceed to **Custom Domain Setup** below

---

## 🌐 Custom Domain Setup (Porkbun)

### Step 1: Add Domain in Netlify

1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter your domain: `npequities.com`
4. Netlify will guide you through DNS setup

### Step 2: Configure DNS in Porkbun

#### Option A: Netlify DNS (Easiest, Recommended)

1. In Netlify, go to **Domain settings** → **"Set up Netlify DNS"**
2. Netlify will show you **4 nameservers**, like:
   ```
   dns1.p03.nsone.net
   dns2.p03.nsone.net
   dns3.p03.nsone.net
   dns4.p03.nsone.net
   ```

3. **In Porkbun**:
   - Go to **Domain Management** → Your domain → **"Nameservers"**
   - Select **"Use custom nameservers"**
   - Enter all 4 Netlify nameservers
   - Click **"Save"**

4. Wait 5-60 minutes for DNS propagation

5. Back in Netlify, click **"Verify DNS configuration"**

6. Netlify will automatically:
   - Provision SSL certificate (Let's Encrypt)
   - Enable HTTPS
   - Set up www redirect

✅ **Done!** Your site will be live at `https://npequities.com` and `https://www.npequities.com`

---

#### Option B: Keep Porkbun DNS (Advanced)

If you prefer to keep DNS at Porkbun:

1. In Netlify, note the **load balancer IP** (shown in Domain settings)
   - Usually: `75.2.60.5`

2. **In Porkbun DNS**:
   - Go to **Domain Management** → **DNS**
   - Add these records:

| Type | Host | Answer | TTL |
|------|------|--------|-----|
| A | @ | 75.2.60.5 | 600 |
| CNAME | www | [your-site].netlify.app | 600 |

3. **Enable SSL in Netlify**:
   - Go to **Site settings** → **Domain management** → **HTTPS**
   - Click **"Verify DNS configuration"**
   - Netlify will issue an SSL certificate (takes 5-10 minutes)

4. Check propagation:
   - [https://dnschecker.org](https://dnschecker.org)

---

## 🔧 Environment Variables

If you need to set environment variables (e.g., API keys):

1. Go to **Site settings** → **Environment variables**
2. Add:
   - `NEXT_PUBLIC_SITE_URL` = `https://npequities.com`
   - Any other variables (GA4 ID, email service keys, etc.)

3. **Redeploy** for changes to take effect:
   - Go to **Deploys** → **Trigger deploy** → **"Deploy site"**

---

## 📊 Build Settings (netlify.toml)

Your site includes a `netlify.toml` with:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NEXT_PUBLIC_SITE_URL = "https://npequities.com"
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

This ensures:
- ✅ Next.js 15 compatibility
- ✅ Security headers (X-Frame-Options, CSP, etc.)
- ✅ www → non-www redirects
- ✅ Optimized builds

---

## ✅ Post-Deployment Checklist

- [ ] Site loads at custom domain (https://npequities.com)
- [ ] SSL certificate active (green padlock)
- [ ] www redirects to non-www
- [ ] All pages render correctly (Home, Approach, Insights, Contact, etc.)
- [ ] Contact form submits (check Netlify Functions logs)
- [ ] Images load (replace placeholders with real images)
- [ ] No console errors
- [ ] Lighthouse score: Performance ≥90, Accessibility ≥95
- [ ] Mobile responsive (test on phone)

---

## 🔍 Troubleshooting

### Build Fails

**Error**: `Module not found` or `Cannot find module`

**Fix**:
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` locally
3. Push changes
4. Trigger new deploy

---

### SSL Not Provisioning

**Error**: "SSL certificate pending"

**Fix**:
1. Verify DNS propagation: [https://dnschecker.org](https://dnschecker.org)
2. Wait 10-30 minutes
3. In Netlify, go to **Domain settings** → **HTTPS** → **"Renew certificate"**

---

### 404 on Pages

**Error**: Insights or case study pages show 404

**Fix**:
1. Ensure MDX files are in `content/` folder
2. Rebuild locally: `npm run build`
3. Push changes
4. Redeploy

---

### Contact Form Not Working

**Error**: Form submits but no email received

**Fix**:
1. Check **Netlify Functions** logs (Site → Functions → contact)
2. In production, integrate email service:
   - [SendGrid](https://sendgrid.com)
   - [AWS SES](https://aws.amazon.com/ses/)
   - [Resend](https://resend.com)
3. Update `app/api/contact/route.ts` with email service

---

## 📚 Additional Resources

- **Netlify Next.js Docs**: [https://docs.netlify.com/integrations/frameworks/next-js/](https://docs.netlify.com/integrations/frameworks/next-js/)
- **Netlify DNS Setup**: [https://docs.netlify.com/domains-https/custom-domains/](https://docs.netlify.com/domains-https/custom-domains/)
- **Porkbun DNS Guide**: [https://kb.porkbun.com/article/54-how-to-set-up-dns-records](https://kb.porkbun.com/article/54-how-to-set-up-dns-records)

---

## 🆘 Support

- **Netlify Support**: [https://www.netlify.com/support/](https://www.netlify.com/support/)
- **Netlify Forums**: [https://answers.netlify.com/](https://answers.netlify.com/)
- **Porkbun Support**: [https://porkbun.com/support](https://porkbun.com/support)

---

**Last Updated**: January 2025
