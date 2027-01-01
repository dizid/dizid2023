import { h } from 'vue'
import HomeView from '../views/HomeView.vue'
import { blogPosts } from '../data/blogPosts.js'
import { aiFeaturesPages } from '../data/aiFeaturesPages.js'

// Each post body is its own small chunk, so reading one post doesn't download them all.
const postBodies = import.meta.glob('../content/blog/*.html', { query: '?raw', import: 'default' })

// The router waits for both the view and the body before rendering, so the
// prerender and the hydration have the text right away. Every post gets its own
// wrapper component, so a link from one post to another renders a fresh view.
const loadBlogPost = (slug) => async () => {
  const [view, body] = await Promise.all([
    import('../views/BlogPostView.vue'),
    postBodies[`../content/blog/${slug}.html`]?.() ?? '' // no HTML file: empty post, not a crash
  ])
  return { name: `BlogPost-${slug}`, render: () => h(view.default, { slug, body }) }
}

// One static route per blog post (not a dynamic /blog/:slug), so vite-ssg
// prerenders every post to its own HTML file without extra config.
const blogPostRoutes = blogPosts.map((post) => ({
  path: `/blog/${post.slug}`,
  name: `blog-${post.slug}`,
  component: loadBlogPost(post.slug)
}))

export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('../views/ProjectsView.vue')
  },
  {
    path: '/hire',
    name: 'hire',
    component: () => import('../views/HireView.vue')
  },
  {
    path: '/hire/mvp-development',
    name: 'mvp-development',
    component: () => import('../views/MvpDevelopmentView.vue')
  },
  {
    path: '/hire/fix-ai-built-app',
    name: 'fix-ai-built-app',
    component: () => import('../views/FixAiBuiltAppView.vue')
  },
  {
    path: '/fixed-price-mvp-for-non-technical-founders',
    name: 'fixed-price-mvp',
    component: () => import('../views/FixedPriceMvpView.vue')
  },
  // "Add AI features to your existing app" page, Dutch + English (T-0052)
  {
    path: aiFeaturesPages.nl.path,
    name: 'ai-features-nl',
    component: () => import('../views/AiFeaturesView.vue'),
    props: { lang: 'nl' }
  },
  {
    path: aiFeaturesPages.en.path,
    name: 'ai-features-en',
    component: () => import('../views/AiFeaturesView.vue'),
    props: { lang: 'en' }
  },
  // AI Visibility Fix Pack, English + Dutch: preview only, noindex and not linked
  // from any page until Marc approves the offer (T-1260)
  // (paths also in src/data/geoFixPack.js; not imported here, to keep its text
  // out of the bundle every page loads)
  {
    path: '/geo-fix-pack',
    name: 'geo-fix-pack-en',
    component: () => import('../views/GeoFixPackView.vue'),
    props: { lang: 'en' }
  },
  {
    path: '/nl/geo-fix-pack',
    name: 'geo-fix-pack-nl',
    component: () => import('../views/GeoFixPackView.vue'),
    props: { lang: 'nl' }
  },
  {
    path: '/what-is-dizid',
    name: 'what-is-dizid',
    component: () => import('../views/WhatIsDizidView.vue')
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../views/BlogIndexView.vue')
  },
  ...blogPostRoutes,
  // Anything else: "Page not found". Prerendered once as /404 (vite.config.js) and
  // served by Netlify with status 404 for every path that has no page.
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue')
  }
]

// Scroll to top on route change, or to hash if present
export function scrollBehavior(to, from, savedPosition) {
  if (savedPosition) {
    return savedPosition
  }
  if (to.hash) {
    return { el: to.hash, behavior: 'smooth' }
  }
  return { top: 0 }
}
