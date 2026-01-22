# CareerForge Pro

ATS-Proof Resume Generator & Job Matcher.

## Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Vanilla CSS (CSS Modules + Variables) with Glassmorphism Theme.
- **Database**: (TBD - Recommended: Postgres via Supabase or Neon)
- **AI**: OpenAI / LLM Integration
- **PDF**: Puppeteer (Headless Chrome)
- **Payments**: Stripe

## Project Structure
- `src/app`: Frontend pages and API routes.
- `src/lib/agents`: Logic for JD Analysis and Resume Rewriting.
- `src/lib/pdf`: PDF generation logic using Puppeteer.
- `src/lib/stripe`: Subscription management.

## Getting Started
1. `npm install`
2. `npm run dev`

## Core Features
1. **JD Analysis Agent**: Scrapes and parses Job Descriptions for keywords.
2. **AI Rewrite Logic**: Optimizes resume bullet points for ATS scores.
3. **PDF Engine**: Pixel-perfect rendering via Puppeteer.
