# midcenturist.

Website for Midcenturist SA, built with **Next.js (App Router, TypeScript)**, **GSAP + ScrollTrigger**, **Lenis** and **Locomotive Scroll v5**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Pages

| Route | File | What it is |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Homepage |
| `/shop` | `src/app/shop/page.tsx` | All pieces. `/shop?category=living-room` opens it filtered |
| `/product/[slug]` | `src/app/product/[slug]/page.tsx` | One piece |
| `/about` | `src/app/about/page.tsx` | About |
| `/contact` | `src/app/contact/page.tsx` | Contact |
| `/sold` | `src/app/sold/page.tsx` | Sold archive |

## Folder structure

```
src/
  app/                  routes, root layout, globals.css
  components/
    layout/             site chrome: Header, MenuOverlay, CartDrawer, Cursor, Footer, SmoothScroll
    ui/                 small building blocks: Button, RollText, Dropdown, Media
    motion/             animation wrappers: MaskLines, Reveal, Parallax
    sections/           blocks shared by several pages: PageHero, SectionHead, ClosingBand
    product/            ProductCard, ProductGrid, ProductRow, ShopControls, ShopView, ProductView, AngleLoop
    home/               homepage sections: Hero, AboutIntro, FeaturedProducts, CategoryScroller, StoryBand, SoldTeaser, Newsletter
    sold/               SoldGallery, SoldModal
    contact/            ContactDetails, ContactForm, Showroom
  context/              StoreContext (cart + menu/cart open state)
  data/                 site.ts, categories.ts, products.ts, sold.ts  <- all content lives here
  hooks/                useDragLoop (auto-scroll + drag + scroll-driven rows)
  lib/                  gsap.ts (plugin registration), filterProducts.ts
public/
  logo/                 logo files
  images/               put photography here
```

Pages are thin: they only arrange components. To build a new page, compose `PageHero`, `SectionHead`, `Reveal`, `MaskLines`, `Media`, `Button` and `ClosingBand`.

## How the motion fits together

- `components/layout/SmoothScroll.tsx` creates one **Locomotive Scroll v5** instance per route. Locomotive v5 runs on **Lenis**, is driven by GSAP's ticker, and calls `ScrollTrigger.update()` on every scroll, so all three stay in step.
- **Locomotive** handles parallax through `data-scroll data-scroll-speed` (see `motion/Parallax.tsx` and the hero image).
- **GSAP** handles everything else: line reveals (`MaskLines`), fade-ups (`Reveal`), the pinned category scroller, the hero slideshow, the cursor and the footer wordmark.
- `hooks/useDragLoop.ts` powers the homepage product row and the product-page angle loop.
- Overlays call `useLockScroll(open)` to pause scrolling.
- Everything respects `prefers-reduced-motion`.

## Adding real content

All content is in `src/data`. Nothing else needs to change.

- **Products:** edit `data/products.ts`. Only the Danish Teak Sideboard is real; the rest are bracketed placeholders.
- **Images:** drop files in `public/images` and set `image` (card) and `angles` (product page: front, side, top, back) on a product, `image` on a category or sold piece. `ui/Media.tsx` shows a labelled grey block wherever no image is set.
- **Product-page angles:** shoot every angle on the same plain background so the loop looks continuous.
- **Contact details, socials, menu:** `data/site.ts`.

## Still to connect (search the code for `TODO`)

- Checkout: the cart is in memory only and the Checkout button goes to Contact.
- Contact form and newsletter: they show a success state but send nothing yet.
- Social links are `#`.
- Shipping, Returns and FAQ links point at Contact until those pages exist.
- Bracketed copy such as `[YOUR DELIVERY TERMS]`, `[YEAR]` and `[PRICE]`.

Styles are in one file, `src/app/globals.css`, in numbered sections with design tokens at the top.
