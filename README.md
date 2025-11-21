README.md (for frontend repo)

# Next.js Vercel Blog Client

**Title:** Next.js Vercel Blog Client

**Description:** A responsive multi-page Next.js TypeScript application hosted on Vercel, consuming the WordPress REST API for authentication and blog post management, styled with a blue, gold and white theme.

## Setup

1. Clone the repo
```bash
git clone git@github.com:yourusername/nextjs-frontend.git
cd nextjs-frontend

2. Install dependencies



npm install

3. Create an .env.local from .env.local.example and set NEXT_PUBLIC_API_BASE to your WordPress REST base (e.g. https://example.com/wp-json)


4. Run dev server



npm run dev

Deployment (Vercel)

1. Push repository to GitHub


2. Create a new Vercel project and import the repo


3. Add environment variables in Vercel project settings (NEXT_PUBLIC_API_BASE, NEXT_PUBLIC_VERCEL_URL)


4. Deploy



Notes

Authentication uses JWT from WordPress jwt-auth plugin. For production use secure httpOnly cookies and server-side handling

The frontend expects some custom WP REST route /mytheme/v1/user-posts for user post listing; the backend theme includes that endpoint in the plan


---

### .gitignore
