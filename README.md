# Star Bangla Trading website

The company profile site, built with React 19, Vite 8 and TypeScript.

## Run it

You need Node.js 22.22 or newer.

```bash
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Starts the site with live reload                |
| `npm run build`     | Checks the types and writes the site to `dist/` |
| `npm run preview`   | Serves `dist/` so you can check the final build |
| `npm run typecheck` | Checks the types only                           |
| `npm run lint`      | Looks for common mistakes                       |
| `npm run format`    | Formats the code                                |

## Put it online

Run `npm run build` and upload everything inside `dist/`, including the hidden `.htaccess` file.

Pages have their own addresses, such as `/products/food`, so the server must send unknown addresses
to `index.html`. That is already set up for Apache and cPanel (`public/.htaccess`), Netlify and
Cloudflare Pages (`public/_redirects`), and Vercel (`vercel.json`). On Nginx, add
`try_files $uri /index.html;`.

If the site lives in a subfolder, set `base` in `vite.config.ts` and `RewriteBase` in
`public/.htaccess` to that folder.

## Change the content

| To change                                          | Edit                     |
| -------------------------------------------------- | ------------------------ |
| Phone, email, address, trade licence, BIN, TIN     | `src/data/site.ts`       |
| Sales areas, company numbers, delivery steps, jobs | `src/data/site.ts`       |
| Products                                           | `src/data/products.ts`   |
| Categories                                         | `src/data/categories.ts` |
| "Good to know" advice                              | `src/data/guides.ts`     |
| Team                                               | `src/data/team.ts`       |
| Photo albums                                       | `src/data/gallery.ts`    |
| Sister companies                                   | `src/data/sisters.tsx`   |
| Navbar and phone bar                               | `src/data/navigation.ts` |

**To add a product,** put its `.webp` photo in `src/assets/products/` and copy an entry in
`products.ts`. In `photos`, write the file name without `.webp`. A wrong category or a missing field
stops the build with a message that names the line.

## Folders

```
src/
  assets/       product cutouts and photos
  components/   layout, home sections, products, gallery, forms
  data/         all text and lists
  hooks/        scroll, reveal and reduced-motion helpers
  lib/          addresses, form checks, WhatsApp links, image lookup
  pages/        one file for each page
  styles/       one file for each area; colours are at the top of base.css
```

## When something goes wrong

- **A page crashes:** visitors see a message with "Try again". The navbar and footer keep working.
- **The whole app crashes:** visitors see your phone number, email and a reload button.
- **An unknown address, product, category or album:** visitors see a "not found" page with links.
- **An image is missing:** a placeholder takes its place, and the console names the file.
- **A form has a mistake:** the message appears under the field, and the cursor moves to it.
- **The browser blocks copying:** the text is selected, so the visitor can copy it by hand.

Errors are logged in `src/components/ErrorBoundary.tsx`. To collect them, connect a reporting
service there.
