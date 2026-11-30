# Vercel Deployment & Domain Setup Guide for adsinnovation.in

---

## 1. Quick Deployment Steps on Vercel

### Step A: Push Code to GitHub / GitLab / Bitbucket
Ensure your project repository contains the project files (`frontend`, `backend`, `vercel.json`, etc.).

### Step B: Import to Vercel
1. Go to [https://vercel.com/new](https://vercel.com/new) and log in.
2. Select your repository and click **Import**.
3. Under **Project Settings**:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: Click "Edit" and choose `frontend` *(Recommended)*.
     *(Note: Even if you keep it at root `.`, our included root `vercel.json` will build it automatically).*
   - **Build Command**: Leave default (`next build`)
   - **Output Directory**: Leave default (`.next`)

---

## 2. Environment Variables to Add in Vercel

In Vercel -> Project -> **Settings** -> **Environment Variables**, add the following:

| Variable Name | Required / Optional | Value for Production | Description |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Recommended** | `https://adsinnovation.in` | Canonical URL for SEO, OpenGraph sharing, sitemap & robots |
| `NEXT_PUBLIC_API_URL` | Optional | *(Leave Empty)* | Keep empty to use built-in Vercel serverless API routes (`/api/...`) |
| `NOTIFICATION_EMAIL` | Optional | `sales@adsinnovation.in` | Email address where leads & RFQ submissions are sent |
| `RESEND_API_KEY` | Optional | `re_xxxxxxxxxxxx` | Sign up free at [resend.com](https://resend.com) (3,000 free emails/mo) if you want instant customer inquiry alerts sent to your email |
| `PYTHON_BACKEND_URL` | Optional | *(Leave Empty)* | Only needed if you host the Python FastAPI app separately on Render/Railway |

---

## 3. Connecting Your Custom Domain: `adsinnovation.in`

1. Go to your project on Vercel -> **Settings** -> **Domains**.
2. Type **`adsinnovation.in`** and click **Add**.
3. Vercel will ask if you want to redirect `www.adsinnovation.in` to `adsinnovation.in` (Select **Yes / Recommended**).
4. Go to your domain registrar (GoDaddy, Namecheap, Hostinger, Cloudflare, etc.) where you purchased `adsinnovation.in`.
5. Add the following **DNS Records**:

| Type | Name / Host | Value / Target | TTL |
|---|---|---|---|
| **A** | `@` (or leave empty) | `76.76.21.21` | Automatic / 3600 |
| **CNAME** | `www` | `cname.vercel-dns.com` | Automatic / 3600 |

*Vercel will automatically issue a free SSL Certificate (HTTPS) once DNS propagates (typically 5 to 30 minutes).*

---

## 4. Production Architectural Highlights

- **Built-in Serverless API**: RFQ inquiries (`/api/rfq`), customer contact forms (`/api/inquiries`), and live IIoT 5.0 machine telemetry (`/api/iot-metrics`) run natively on Vercel Edge/Serverless functions.
- **Zero CORS / Mixed Content Issues**: All frontend requests use relative paths (`/api/...`), ensuring fast response times without browser cross-origin blocks.
- **Automated SEO & Indexing**: Includes dynamic `sitemap.xml`, `robots.txt`, and OpenGraph preview cards for Google search ranking.
