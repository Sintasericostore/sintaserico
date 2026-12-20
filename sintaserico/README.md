# Sinta-se Rico / Riqueza

Premium DTC streetwear e-commerce site for the Angolan brand **Sinta-se Rico**.

## Stack
- Astro 4 (static output)
- Tailwind CSS
- TypeScript
- Client-side cart (LocalStorage)
- WhatsApp checkout flow (ready for future D1 admin panel)

## Development

```bash
npm install
npm run dev
```

## Build & Deploy (Cloudflare Pages)

```bash
npm run build
```

Deploy the `dist/` folder to Cloudflare Pages (connect the GitHub repo and set build command `npm run build`, output directory `dist`).

## Notes
- All prices in AOA
- Portuguese only
- Cart persists in browser
- Checkout generates a pre-filled WhatsApp message
- Product data lives in `src/data/products.ts` (easy to later replace with D1)
