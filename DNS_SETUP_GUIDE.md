# DNS Setup Guide: Porkbun → Vercel

This guide walks you through connecting a **Porkbun domain** to **Vercel** for the NP Equities website. Follow these steps to point your custom domain (e.g., `npequities.com`) to your Vercel deployment.

---

## 📋 Prerequisites

1. **Porkbun Account**: You own a domain registered with Porkbun (e.g., `npequities.com`)
2. **Vercel Account**: Your NP Equities site is deployed on Vercel
3. **Vercel Project URL**: You have a working Vercel deployment (e.g., `np-equities.vercel.app`)

---

## 🎯 Overview

We'll configure DNS to point both the **apex domain** (`npequities.com`) and the **www subdomain** (`www.npequities.com`) to Vercel.

| Domain Type | Record Type | Target |
|-------------|-------------|--------|
| Apex (`npequities.com`) | A | Vercel IPs (`76.76.19.19`, `76.76.21.21`) |
| WWW (`www.npequities.com`) | CNAME | `cname.vercel-dns.com` |

> **Note**: Vercel will automatically provision an SSL certificate via Let's Encrypt once DNS propagates.

---

## 📝 Step-by-Step Instructions

### Step 1: Add Domain in Vercel

1. **Log in to Vercel** ([vercel.com](https://vercel.com))
2. Navigate to your **NP Equities project**
3. Go to **Settings** → **Domains**
4. Click **"Add Domain"**
5. Enter your apex domain: `npequities.com`
   - Click **"Add"**
   - Vercel will show you the DNS records you need to add
6. Repeat for the www subdomain: `www.npequities.com`

> **Screenshot Placeholder**: Vercel Domains page with "Add Domain" button highlighted.

---

### Step 2: Configure DNS in Porkbun

#### 2.1: Access DNS Management

1. **Log in to Porkbun** ([porkbun.com](https://porkbun.com))
2. Go to **Account** → **Domain Management**
3. Find your domain (`npequities.com`) and click **"DNS"** or **"Manage"**

> **Screenshot Placeholder**: Porkbun dashboard with "DNS" button highlighted.

---

#### 2.2: Delete Conflicting Records (if any)

Before adding new records, **remove any existing A or CNAME records** for the apex domain (`@`) and www subdomain that might conflict.

- Look for records with:
  - **Host**: `@` or `www`
  - **Type**: `A`, `AAAA`, or `CNAME`
- Delete them if they point to old hosting providers

> **Screenshot Placeholder**: Porkbun DNS records list with "Delete" option highlighted.

---

#### 2.3: Add A Records for Apex Domain

1. Click **"Add Record"** or **"Add"**
2. Fill in the form:
   - **Type**: `A`
   - **Host**: `@` (or leave blank—represents the apex domain)
   - **Answer/Value**: `76.76.19.19`
   - **TTL**: `600` (or default)
3. Click **"Add"** or **"Save"**

4. **Repeat** to add a second A record:
   - **Type**: `A`
   - **Host**: `@`
   - **Answer/Value**: `76.76.21.21`
   - **TTL**: `600`

> **Important**: Vercel requires **two A records** for redundancy. Check Vercel's documentation for the latest IPs: [https://vercel.com/docs/concepts/projects/domains](https://vercel.com/docs/concepts/projects/domains)

> **Screenshot Placeholder**: Porkbun "Add Record" form with A record details filled in.

---

#### 2.4: Add CNAME Record for WWW Subdomain

1. Click **"Add Record"** again
2. Fill in the form:
   - **Type**: `CNAME`
   - **Host**: `www`
   - **Answer/Value**: `cname.vercel-dns.com`
   - **TTL**: `600`
3. Click **"Add"** or **"Save"**

> **Screenshot Placeholder**: Porkbun "Add Record" form with CNAME record details.

---

#### 2.5: Verify Your DNS Records

After adding, your DNS records should look like this:

| Type | Host | Answer/Value | TTL |
|------|------|--------------|-----|
| A | @ | 76.76.19.19 | 600 |
| A | @ | 76.76.21.21 | 600 |
| CNAME | www | cname.vercel-dns.com | 600 |

> **Screenshot Placeholder**: Porkbun DNS records list showing all three records.

---

### Step 3: Wait for DNS Propagation

DNS changes can take **5 to 60 minutes** to propagate globally (sometimes up to 24 hours in rare cases).

#### Check Propagation Status

Use these tools to verify DNS propagation:

- [https://dnschecker.org](https://dnschecker.org)
- [https://whatsmydns.net](https://whatsmydns.net)

Enter your domain (`npequities.com`) and check if:
- **A records** point to `76.76.19.19` and `76.76.21.21`
- **CNAME record** for `www` points to `cname.vercel-dns.com`

---

### Step 4: Verify in Vercel

1. Go back to **Vercel** → **Settings** → **Domains**
2. You should see both domains (`npequities.com` and `www.npequities.com`) listed
3. Once DNS propagates, Vercel will:
   - Show a **green checkmark** ✅ next to each domain
   - Automatically provision an **SSL certificate** (Let's Encrypt)
   - Enable **HTTPS** for your site

> **Screenshot Placeholder**: Vercel Domains page with green checkmarks indicating successful configuration.

---

### Step 5: Test Your Site

1. Open a browser and navigate to:
   - [https://npequities.com](https://npequities.com)
   - [https://www.npequities.com](https://www.npequities.com)

2. Verify:
   - Site loads correctly
   - **HTTPS** (padlock icon) is enabled
   - No certificate warnings

3. Test redirects:
   - `http://npequities.com` → should redirect to `https://npequities.com`
   - `http://www.npequities.com` → should redirect to `https://www.npequities.com`

---

## 🔧 Troubleshooting

### Issue: "Domain not verified" in Vercel

**Solution**: DNS has not propagated yet. Wait 15-30 minutes and refresh the Vercel Domains page.

---

### Issue: "DNS_PROBE_FINISHED_NXDOMAIN" error

**Solution**:
1. Verify you added the correct A and CNAME records in Porkbun
2. Check for typos in the Host or Answer fields
3. Clear your browser's DNS cache or try in an incognito window

---

### Issue: SSL certificate not provisioning

**Solution**:
1. Ensure DNS is fully propagated (check with [dnschecker.org](https://dnschecker.org))
2. In Vercel, try removing and re-adding the domain
3. Wait up to 24 hours for Let's Encrypt to issue the certificate

---

### Issue: Site loads but shows old content

**Solution**:
1. Clear your browser cache (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
2. Check Vercel deployment logs to ensure the latest build deployed successfully

---

## 📚 Additional Resources

- **Vercel DNS Documentation**: [https://vercel.com/docs/concepts/projects/domains](https://vercel.com/docs/concepts/projects/domains)
- **Porkbun DNS Guide**: [https://kb.porkbun.com/article/54-how-to-set-up-dns-records](https://kb.porkbun.com/article/54-how-to-set-up-dns-records)
- **DNS Propagation Checker**: [https://dnschecker.org](https://dnschecker.org)

---

## ✅ Success Checklist

- [ ] Added domain in Vercel (apex + www)
- [ ] Added two A records in Porkbun for apex domain
- [ ] Added CNAME record in Porkbun for www subdomain
- [ ] DNS propagation complete (verified via dnschecker.org)
- [ ] Green checkmarks in Vercel Domains page
- [ ] SSL certificate issued (HTTPS enabled)
- [ ] Site loads at both npequities.com and www.npequities.com
- [ ] HTTP → HTTPS redirects working

---

## 🆘 Need Help?

If you encounter issues:

1. **Check Vercel Logs**: Deployment → Function Logs
2. **Verify DNS Records**: Use [dnschecker.org](https://dnschecker.org)
3. **Contact Support**:
   - Vercel Support: [https://vercel.com/support](https://vercel.com/support)
   - Porkbun Support: [https://porkbun.com/support](https://porkbun.com/support)

---

**Last Updated**: January 2025
