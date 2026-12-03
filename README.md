# Gappalicious

A responsive Next.js landing page for Gappalicious, a Pakistani street-food startup serving chocolate-filled gol gappa. The site uses the App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide icons; orders are assembled client-side and handed off to WhatsApp.

## Run locally

1. Install Node.js 20.9 or later.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env.local` and replace its placeholder values.
4. Start the development server:

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000).

Run the production checks with:

```bash
npm run lint
npm run build
```

## Edit the site content

Most business copy, menu details, prices, FAQ answers, delivery areas, social links and sample testimonials live in [`src/data/site.ts`](./src/data/site.ts).

- Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` using the international country code and digits only (for example `923001234567`). The app has an obvious placeholder fallback; replace it before launch.
- Update the Instagram, TikTok and Facebook URLs in `site.social`.
- Change the confirmed Classic Chocolate Box price in `site.products`.
- Replace the shared `PRICE_TODO` constant once the Premium Upgrade and Gift Box prices are confirmed. Both currently display `Rs XXX`.
- Replace the delivery-area and payment-method TODO copy with confirmed details.
- Testimonials are explicitly marked as samples. Replace them with real, approved feedback before launch.
- Update `.env.local`'s `NEXT_PUBLIC_SITE_URL` (and deployment environment variables) to the live canonical origin. This feeds metadata, sitemap and robots output.

## Add product photos

Drop optimized images into `public/images/` using these names:

- `hero.jpg`
- `product-1.jpg` through `product-6.jpg`

The `ProductImage` component first tries each image and presents a branded inline SVG illustration if the file is absent. Image paths are set in `site.products` and can be changed there. Keep product photography sized for its card and hero placement; Next.js will serve it through `next/image`.

The original `public/images/logo.png` referenced in the brief was not present in the supplied workspace. A small branded SVG fallback is provided at `public/images/logo.svg`; replace it or add the original logo at its expected PNG path when available. It is only displayed at small logo sizes.

## Deploy to Vercel

1. Push the project to a Git provider and import it into Vercel.
2. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_SITE_URL` in the Vercel project environment variables for Preview and Production.
3. Deploy with the default Next.js build settings. Vercel runs `npm run build`.
4. Before launch, replace all business TODO placeholders and test ordering/social links on the deployed domain.

## Content that must be confirmed before launch

- WhatsApp phone number and display formatting.
- Premium Upgrade and Gift Box prices (`PRICE_TODO`).
- Actual delivery areas and accepted payment methods.
- Canonical production website URL.
- Social profile URLs, if the configured handles differ from `@gappalicious`.
- Real testimonials and approved product photos.
- Original brand logo asset (the expected PNG was not in the supplied workspace).
