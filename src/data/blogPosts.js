// Blog post list (metadata only). The post bodies are plain HTML files in
// src/content/blog/<slug>.html, loaded by BlogPostView. To add a post: add an
// entry here (newest first) and a matching HTML file. The router, the /blog
// list, the sitemap and rss.xml (scripts/build-blog-feeds.mjs) all read this list.
// Kept free of imports so the Node build script can import it directly.

export const SITE_URL = 'https://dizid.com'

export const blogPosts = [
  {
    slug: 'ai-chatbot-small-business-website',
    title: "AI chatbot for your business website: what it can and can't do",
    description: "What an AI chat assistant on a small business website handles well, what it must not do, how to stop made-up answers, and what it really costs to run.",
    datePublished: '2026-11-17',
    dateModified: '2026-11-17'
  },
  {
    slug: 'duplicate-stripe-subscriptions-one-customer',
    title: "Customer charged twice? Stop duplicate Stripe subscriptions",
    seoTitle: "Duplicate Stripe subscriptions: find, cancel and prevent them | Dizid",
    description: "A customer charged twice is a refund and a support ticket. Find duplicate Stripe subscriptions, cancel the right one and stop it recurring in code.",
    datePublished: '2026-11-15',
    dateModified: '2026-11-15'
  },
  {
    slug: 'lost-updates-two-tabs-overwrite-changes',
    title: "Saving in one tab wipes another tab's changes? Lost updates",
    description: "Edits vanish when two tabs or two people save the same record? Why lost updates happen and how to fix them with a version check. Checked in Nov 2026.",
    datePublished: '2026-11-15',
    dateModified: '2026-11-15'
  },
  {
    slug: 'pdf-invoices-reports-ai-built-app',
    title: "Create PDF invoices and reports in your AI-built app",
    description: "Three ways to make PDFs in your AI-built app, the hosting limits that break them, and how to store and send invoices safely. Checked in November 2026.",
    datePublished: '2026-11-14',
    dateModified: '2026-11-14'
  },
  {
    slug: 'csv-import-ai-built-app-excel-semicolons',
    title: "Let users import a spreadsheet (CSV) without the mess",
    description: "How to add CSV import to your AI-built app: semicolons, encoding, dates, server checks, row errors and safe re-imports. Checked in November 2026.",
    datePublished: '2026-11-14',
    dateModified: '2026-11-14'
  },
  {
    slug: 'password-reset-magic-link-expired-invalid',
    title: "Reset or magic link says expired? Causes and fixes",
    description: "Reset or magic link says expired or invalid in your AI-built app? Email scanners, redirect URLs, PKCE and limits, with fixes. Checked in November 2026.",
    datePublished: '2026-11-14',
    dateModified: '2026-11-14'
  },
  {
    slug: 'security-headers-ai-built-app-csp-hsts',
    title: "Security headers for your AI-built app: what to add first",
    description: "Scan says missing security headers? What CSP, HSTS and the rest do, and how to add them on Netlify or Vercel without breaking Stripe. Checked in Nov 2026.",
    datePublished: '2026-11-13',
    dateModified: '2026-11-13'
  },
  {
    slug: 'undo-deleted-data-soft-delete-audit-log',
    title: "Someone deleted data in your app by mistake: undo it",
    description: "How to undo a deleted record in your AI-built app: soft delete, a change history, and what host restores can't do. Checked in November 2026.",
    datePublished: '2026-11-13',
    dateModified: '2026-11-13'
  },
  {
    slug: 'users-logged-out-ai-built-app-sessions',
    title: "Users keep getting logged out of your app? Causes and fixes",
    description: "Users keep getting logged out of your AI-built app? Causes on Supabase and Firebase, Safari limits, domains and tabs, with fixes. Checked in Nov 2026.",
    datePublished: '2026-11-13',
    dateModified: '2026-11-13'
  },
  {
    slug: 'buttons-stop-working-after-deploy-stale-files',
    title: "Buttons stop working after you deploy? Old files in open tabs",
    description: "Why taps do nothing or pages go blank for people who had your app open during a deploy, and the fix: reload once, with a guard. Checked in November 2026.",
    datePublished: '2026-11-12',
    dateModified: '2026-11-12'
  },
  {
    slug: 'live-updates-realtime-or-polling-ai-built-app',
    title: "Live updates in your AI-built app: realtime or polling?",
    description: "Realtime, polling or refresh? What each costs in Supabase and Firestore, and how to keep it secure and stable on phones. Checked in November 2026.",
    datePublished: '2026-11-12',
    dateModified: '2026-11-12'
  },
  {
    slug: 'small-app-maintenance-monthly-routine',
    title: "App maintenance for a small app: a monthly routine",
    description: "What to check each month, quarter and year to keep a small web app healthy: alerts, bills, backups, Node.js versions. Checked in November 2026.",
    datePublished: '2026-11-12',
    dateModified: '2026-11-12'
  },
  {
    slug: 'marketplace-payments-stripe-connect-basics',
    title: "Marketplace payments in your app: Stripe Connect basics",
    description: "How to take a cut and pay sellers in your AI-built app: Stripe Connect, charge types, onboarding, refunds and tests. Checked in November 2026.",
    datePublished: '2026-11-11',
    dateModified: '2026-11-11'
  },
  {
    slug: 'search-ai-built-app-postgres-full-text',
    title: "Slow or missing search in your AI-built app: how to fix it",
    description: "Fix slow or missing search in your AI-built app with Postgres full-text search, typo matching and tests. Vendor facts checked in November 2026.",
    datePublished: '2026-11-11',
    dateModified: '2026-11-11'
  },
  {
    slug: 'form-validation-server-side-ai-built-app',
    title: "Form checks in your AI-built app: browser isn't enough",
    description: "Why browser-only form checks can be skipped, and how to add server and database checks to your AI-built app, with prompts. Checked in November 2026.",
    datePublished: '2026-11-11',
    dateModified: '2026-11-11'
  },
  {
    slug: 'duplicate-records-double-clicks-retries',
    title: "Duplicate records in your AI-built app: double clicks and retries",
    description: "Why your AI-built app saves orders or emails twice, and how to stop it: button locks, unique constraints, idempotency keys. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'lock-down-accounts-that-run-your-app',
    title: "Lock down the accounts that run your app: 2FA, access, recovery",
    description: "Secure the accounts behind your AI-built app: 2FA, recovery codes, team access and domain lock, in a 30-minute checklist. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'add-teams-invites-roles-ai-built-app',
    title: "Add teams to your AI-built app: invites, roles, data per company",
    description: "Add teams to your Lovable, Bolt, Cursor or Replit app: invites, roles and data per company, with a two-company test plan. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'wrong-day-dates-time-zones-ai-built-app',
    title: "Wrong day in your AI-built app? Dates and time zones explained",
    description: "Why your AI-built app shows dates a day off or an hour wrong, and how to fix it: UTC, timestamptz, Intl and daylight saving. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'analytics-small-app-what-to-measure-cookies',
    title: "Analytics for a small app: what to measure, and cookies",
    description: "The five numbers a small app needs, which analytics tool to pick, and when you need a cookie banner, incl. the Dutch rule. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'ai-built-app-launch-day-traffic-spike',
    title: "Will your AI-built app survive a launch-day spike?",
    description: "Where an AI-built app breaks when hundreds arrive at once, and how to prepare: connections, timeouts, email limits, caching. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'let-users-delete-account-what-to-remove',
    title: "Let users delete their account: what to remove and where",
    description: "Add a 'Delete account' option to an AI-built app: Apple, Google and GDPR rules, plus Supabase, Firebase and Stripe cleanup. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'ai-built-web-app-on-phones-pwa-or-app-store',
    title: "Your AI-built app on phones: installable web app or App Store?",
    description: "Installable web app or App Store and Google Play? What each needs, what Apple guideline 4.2 says, and a simple decision guide. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'own-domain-lovable-bolt-app-dns-ssl-www',
    title: "Put your Lovable or Bolt app on your own domain: DNS, SSL, www",
    description: "Move your Lovable or Bolt app to your own domain: which DNS records, www or not, HTTPS errors and what else breaks. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'harden-login-ai-built-app-supabase-firebase',
    title: "Secure the login of your AI-built app: 7 settings to check",
    seoTitle: "Supabase and Firebase Login: 7 Security Checks | Dizid",
    description: "Secure the login of your AI-built app with 7 Supabase and Firebase checks: email confirmation, passwords, rate limits, CAPTCHA, MFA and sessions.",
    datePublished: '2026-11-10',
    dateModified: '2026-12-31'
  },
  {
    slug: 'change-app-database-without-losing-data',
    title: "Change your AI-built app's database without losing data",
    description: "Add a field, rename a column or add a table on a live Lovable, Bolt, Cursor or Replit app without losing data. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'avoid-surprise-bill-vercel-netlify-supabase-firebase',
    title: "Avoid a surprise bill on Vercel, Netlify, Supabase or Firebase",
    description: "Which of Vercel, Netlify, Supabase and Firebase can really stop spending, and which only send alerts? A 15 minute setup guide. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'ai-built-app-works-in-editor-breaks-live',
    title: "Your AI-built app works in the editor but breaks live: 8 causes",
    description: "Lovable, Bolt, Cursor or Replit app fine in the editor but broken live? 8 causes, how to check each fast, and a fix order. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'cors-error-ai-built-app-fix',
    title: "'Blocked by CORS policy' in your AI-built app: the real fix",
    description: "Fix the 'blocked by CORS policy' error in your AI-built app: what it means, preflight, per-platform fixes and a checklist. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'github-security-alerts-ai-built-app',
    title: "GitHub security alerts on your AI-built app: what to fix first",
    description: "Dependabot or npm audit flags your AI-built app? See which alerts matter, what to fix first and how to update safely. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'staging-copy-ai-built-app-preview-test-database',
    title: "A staging copy of your AI-built app: test before customers do",
    description: "Test changes to a Lovable, Bolt or Cursor app safely: preview deploys, a test database, Stripe test keys and preview sign-in. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'add-second-language-dutch-german-ai-built-app',
    title: "Add Dutch or German to your AI-built app without breaking it",
    description: "Adding Dutch or German to a Lovable, Bolt or Cursor app: one URL per language, hreflang, Intl formats and what breaks. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'file-uploads-ai-built-app-checks',
    title: "File uploads in an AI-built app: privacy, limits and costs",
    description: "Who can open the files your users upload? Check public buckets, size limits, image costs and deleted files in an AI-built app. Checked in November 2026.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'admin-page-roles-idor-ai-built-app',
    title: "Anyone can open your admin page: fix roles in AI-built apps",
    description: "Admin page hidden only in the browser? Check roles and \"my own data\" rules in your Lovable, Bolt or Cursor app as a normal user, and how to fix them.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'api-key-exposed-ai-built-app-check',
    title: "Is your API key exposed? Check your AI-built app in 15 minutes",
    seoTitle: "Exposed API Key? Check and Fix Your AI App | Dizid",
    description: "Find out whether your Lovable, Bolt, Cursor or Replit app exposes a secret API key, which keys may be public, and what to do first after a leak.",
    datePublished: '2026-11-10',
    dateModified: '2026-12-31'
  },
  {
    slug: 'spa-seo-lovable-bolt-google-cant-see',
    title: "Google can't see your Lovable or Bolt app: check and fix it",
    description: "Pages missing from Google or ChatGPT? Why Lovable and Bolt apps send crawlers an empty page, how to check in 10 minutes, and the fixes in order of value.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'ai-built-app-broken-on-phones-fixes',
    title: "Your AI-built app looks broken on phones: the fixes that matter",
    seoTitle: "Why your AI-built app looks fine on desktop but not mobile | Dizid",
    description: "Your AI-built app looks fine on your laptop and wrong on every phone. The viewport, layout and touch bugs to check first — and when to get help.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'supabase-project-paused-free-plan',
    title: "Supabase paused your project: why, and how to keep your app up",
    seoTitle: "Supabase paused your project? Why it happens & how to fix it | Dizid",
    description: "Project paused by Supabase? Unpause it, then stop it happening again: keep-alive options, when to move to a paid plan, and a checklist.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'roll-back-broken-deploy-netlify-vercel-lovable-bolt',
    title: "Roll back a broken deploy on Netlify, Vercel, Lovable and Bolt",
    seoTitle: "Roll back a broken deploy: Netlify, Vercel, Lovable, Bolt | Dizid",
    description: "A deploy broke your app? How to roll back on Netlify, Vercel, Lovable, Bolt or GitHub, what a rollback does not undo, and how to prevent the next one.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'testing-ai-built-app-first-tests',
    title: "Testing an AI-built app: the first tests worth writing",
    description: "Every AI prompt breaks something that worked? The first tests to write, in order of risk: payments, permissions, webhooks, a browser test and a week plan.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'european-accessibility-act-small-apps-webshops',
    title: "The European Accessibility Act for small apps and webshops",
    description: "Does the European Accessibility Act apply to your webshop or app? What it covers, the micro-enterprise exemption, key dates and a 30-minute self-check.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'scheduled-jobs-cron-netlify-vercel-supabase',
    title: "Scheduled jobs for a small app: cron on Netlify, Vercel, Supabase",
    seoTitle: "Cron Jobs on Netlify, Vercel & Supabase: Limits & Setup | Dizid",
    description: "Where to run scheduled jobs on Netlify, Vercel, Supabase or GitHub Actions: documented limits, UTC timing, safe repeats and heartbeat checks.",
    datePublished: '2026-11-10',
    dateModified: '2026-12-31'
  },
  {
    slug: 'stop-fake-bot-signups-app',
    title: "Bots are signing up to your app: how to stop fake sign-ups",
    description: "Hundreds of junk accounts or spam in your forms? How to spot bots and stop them with rate limits, CAPTCHA, honeypots and cleanup, plus a 20-minute list.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'move-lovable-bolt-app-own-github-hosting',
    title: "Move your Lovable or Bolt app to your own GitHub and hosting",
    description: "Moving a Lovable or Bolt app to your own GitHub and host? What moves with the code, what does not, and a step-by-step checklist to test before DNS.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'social-sign-in-google-apple-what-breaks',
    title: "Adding Google, Apple or GitHub sign-in: what breaks in production",
    description: "Adding Google, Apple or GitHub sign-in? The redirect, consent screen, Apple rule and duplicate-account problems that break it, plus a test checklist.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'app-uptime-monitoring-error-alerts',
    title: "Is your app down? Uptime checks and error alerts for small apps",
    description: "Customers should not be your alarm. How to set up uptime checks, cron heartbeats, error tracking and money-path alerts on free tiers in 30 minutes.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'app-emails-spam-spf-dkim-dmarc',
    title: "Your app's emails land in spam: SPF, DKIM and DMARC explained",
    description: "Sign-up and password-reset emails landing in spam? How to tell, why default senders fail, what SPF, DKIM and DMARC do, and a safe setup in 15 minutes.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'stripe-payments-ai-built-app-launch',
    title: "Taking payments in an AI-built app: 8 things that break at launch",
    description: "Taking payments with Stripe in an AI-built app? The 8 things I check before launch: live keys, webhooks, double charges, failed renewals, VAT, disputes.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'gdpr-checklist-small-app',
    title: "GDPR for your app: 8 things to check before EU users sign up",
    seoTitle: "GDPR Checklist for a Small App: 8 Checks | Dizid",
    description: "GDPR checklist for small apps with EU users: processing agreements, data location, privacy notice, cookies, user deletion, AI providers and data leaks.",
    datePublished: '2026-11-10',
    dateModified: '2026-12-31'
  },
  {
    slug: 'app-database-backups-supabase-neon-firebase',
    title: "Does your app have backups? What Supabase, Neon and Firebase keep",
    description: "What Supabase, Neon and Firebase really back up on each plan, what they never do (your uploaded files), and a 15-minute check that you can restore.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'small-web-app-running-costs',
    title: "What does a small web app cost to run? My real monthly bills",
    description: "What a small web app costs per month: hosting, database, email, AI and payments, with real bills from my own live apps and the hidden costs to watch.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'slow-ai-built-app-fixes',
    title: "Why is my AI-built app slow? 7 causes and what to fix first",
    seoTitle: "Slow Lovable, Bolt or Cursor App? 7 Fixes | Dizid",
    description: "Is your AI-built app slow? Match the symptom to the cause: database queries, missing indexes, large images, cold starts or slow external services.",
    datePublished: '2026-11-10',
    dateModified: '2026-12-31'
  },
  {
    slug: 'hiring-developer-app-access-handover',
    title: "Hiring a developer for your app? What to share, and how",
    description: "Hiring a developer to fix your app? What to put in the brief, how to give access on GitHub, Supabase, Firebase and Stripe without passwords, and clean-up.",
    datePublished: '2026-11-10',
    dateModified: '2026-11-10'
  },
  {
    slug: 'fix-or-rebuild-ai-built-app',
    title: "Lovable or Bolt app stuck? Fix it or rebuild it: how to decide",
    description: "Every new prompt breaks something else? How to tell if your Lovable, Bolt, Cursor or v0 app can be fixed or needs a rebuild, plus a 30-minute self-check.",
    datePublished: '2026-11-09',
    dateModified: '2026-11-09'
  },
  {
    slug: 'launch-ready-ai-built-app-checklist',
    title: "Launch-ready AI-built app: what I check before real users",
    description: "Built your app with Lovable, Bolt or Cursor? What I check before users pay: prices, Stripe webhooks, live keys, AI cost caps, emails, deploys, backups.",
    datePublished: '2026-11-09',
    dateModified: '2026-11-10'
  },
  {
    slug: 'eu-ai-act-article-50-chatbot-check',
    title: "Does your chatbot say it's an AI? EU AI Act Article 50 check",
    description: "Since 2 August 2026, EU AI Act Article 50 requires website chatbots to say they are an AI. What the rule says, who must act, and a 1-minute check.",
    datePublished: '2026-11-09',
    dateModified: '2026-11-09'
  },
  {
    slug: 'ai-built-app-database-security-checks',
    title: "AI-built app? 5 database checks for Supabase, Firebase, Neon",
    description: "Built your app with Lovable, Bolt, Cursor or v0? Five checks for Supabase, Firebase and Neon that show if strangers can read your users' data.",
    datePublished: '2026-11-09',
    dateModified: '2026-11-10'
  },
  {
    slug: 'lessons-shipping-5-ai-apps-solo',
    title: "What I learned shipping 5 AI apps as a solo developer",
    description: "Lessons from building 5 AI apps alone: capping AI API costs, honest scoring, Stripe webhooks, prerendering for SEO, and why traffic is the hard part.",
    datePublished: '2026-11-09',
    dateModified: '2026-11-09'
  },
  {
    slug: 'get-recommended-by-chatgpt-geo-basics',
    title: "How to get your business recommended by ChatGPT (GEO basics)",
    description: "How ChatGPT, Gemini, Claude and Grok find businesses, what our data on 909 AI-named businesses shows, and 7 GEO basics to get your business recommended.",
    datePublished: '2026-11-09',
    dateModified: '2026-11-09'
  }
]

export const blogPostUrl = (slug) => `${SITE_URL}/blog/${slug}`
