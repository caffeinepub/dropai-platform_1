# DropAI Platform

## Current State
Empty project with scaffolded Motoko actor and no frontend.

## Requested Changes (Diff)

### Add
- Full sidebar dashboard layout with React Router navigation
- Home page with hero, feature highlights, stats bar
- Product Finder page (/products): grid of 12+ mock products with filters (category, price range, demand level), product cards with full details, "View Supplier" button opening AliExpress
- AI Ad Generator page (/ads): form with product name + description, mock ad generation with loading state, outputs: short caption, long caption, hooks, audience targeting, placeholder banner; copy and download buttons
- Store Builder page (/store): store name input, product dropdown, mock store preview generation, "Launch Store" modal with Shopify steps
- Pricing page (/pricing): 4 plans (Free/Starter/Pro/Premium) with monthly/yearly toggle, 25% discount, color coding, testimonials, trust section
- Sidebar navigation (desktop persistent, mobile hamburger): Home, Product Finder, AI Ads, Store Builder, Pricing
- Motoko backend with product data queries and ad generation logic

### Modify
- Empty actor upgraded to support product listings and ad generation

### Remove
- Nothing

## Implementation Plan
1. Generate Motoko backend with: product list query, ad generation function (returns mock ad copy), store builder function
2. Build frontend:
   - React Router with sidebar layout component
   - HomePage with hero + features + stats
   - ProductsPage with mock data grid + filters + loading state
   - AdsPage with form + mock AI generation + copy/download
   - StorePage with form + preview mockup + Shopify modal
   - PricingPage with plan cards + toggle + testimonials
3. Mock data: 12+ products across Electronics, Fashion, Home, Fitness, Beauty
4. All buttons functional: navigation, copy to clipboard, mock download, filter with spinner, modal open/close
