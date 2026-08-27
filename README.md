# Stepwell Footwear Website

A polished, responsive footwear-brand website built with React, Vite, and plain CSS. The experience combines an editorial brand presentation with lightweight e-commerce interactions: product cards, a frontend cart counter, FAQ accordion, contact validation, and newsletter validation.

## Features

- Sticky responsive navigation with mobile hamburger menu.
- Hero section with CTAs that smoothly scroll to Shop and Categories.
- Data-driven Featured Products grid with four product cards.
- Frontend-only Add to Cart interaction with cart count and toast feedback.
- Product Categories, About / Brand Story, Why Choose Us, promotional banner, and testimonials sections.
- Accessible FAQ accordion with one answer open at a time.
- Contact form with required-field and email validation.
- Newsletter form with client-side email validation.
- Responsive layouts for desktop, tablet, mobile, and small mobile screens.
- Subtle hover, entrance, image, and accordion animations.
- `prefers-reduced-motion` support.
- SEO title and meta description in `index.html`.

## Technology

- React 19
- React DOM 19
- Vite 8
- ESLint 10
- Plain CSS
- Manrope, Playfair Display, and DM Mono from Google Fonts

No Tailwind, Bootstrap, Material UI, router, backend, or external UI framework is required.

## Getting Started

### Requirements

- Node.js 18 or newer
- npm

Install dependencies from the project directory:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

On Windows PowerShell, use `npm.cmd` if the execution policy blocks the npm PowerShell shim:

```powershell
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

## Commands

| Command           | Purpose                                   |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Starts Vite with hot module replacement.  |
| `npm run lint`    | Checks JavaScript and JSX with ESLint.    |
| `npm run build`   | Creates the production bundle in `dist/`. |
| `npm run preview` | Serves the built bundle locally.          |

## Structure

```text
website/
|- public/images/
|  |- brand.png.png
|  |- flipkart.png.png
|  |- nike.png.png
|  `- shoes.png.png
|- src/
|  |- components/
|  |  |- About.jsx
|  |  |- Categories.jsx
|  |  |- Contact.jsx
|  |  |- FeaturedProducts.jsx
|  |  |- FAQ.jsx
|  |  |- Footer.jsx
|  |  |- Navigation.jsx
|  |  |- Newsletter.jsx
|  |  |- ProductCard.jsx
|  |  |- PromoBanner.jsx
|  |  |- Testimonials.jsx
|  |  |- WhyChooseUs.jsx
|  |  `- hero.jsx
|  |- App.css
|  |- App.jsx
|  |- index.css
|  `- main.jsx
|- eslint.config.js
|- index.html
|- package.json
`- vite.config.js
```

`App.jsx` owns page-level state and section composition. Components own their local behavior: `Navigation` manages the mobile menu, `FAQ` manages the open accordion item, and `Contact` / `Newsletter` manage form state.

## Page Sections

The page is rendered in this order:

1. Navigation
2. Hero
3. Featured Products
4. Product Categories
5. About / Brand Story
6. Why Choose Us
7. Promotional Banner
8. Testimonials
9. FAQ
10. Contact Us
11. Newsletter CTA
12. Footer

## Interactions

### Navigation and scrolling

Navigation links use section anchors for Home, Shop, Categories, About, and Contact. Hero and promotional CTAs use `scrollIntoView` from `App.jsx` for smooth scrolling. The mobile menu opens and closes through React state and closes after a link is selected.

### Cart

Products are defined once in `FeaturedProducts.jsx` and rendered with `.map()`. `ProductCard` calls `onAddToCart` with the selected product. `App.jsx` increments the frontend-only cart count and displays a temporary confirmation toast. No checkout or backend is connected.

### FAQ

`FAQ.jsx` tracks the open item index. Clicking an open question closes it; clicking a different question switches the open answer. The answer region uses CSS grid rows for a smooth open/close transition.

### Contact form

The contact form validates the required name, email, and message fields. Email addresses are checked against a basic frontend format. Successful submission displays:

> Thank you! Your message has been received.

The form does not send data to a server.

### Newsletter

The newsletter form validates the email field and reports either a validation error or a success message. It is also frontend-only and does not subscribe a real address.

## Styling and Alignment

The visual system is defined in `App.css`:

```css
:root {
  --red: #d01f26;
  --dark: #171717;
  --text: #383735;
  --muted: #77736d;
  --light: #f1f0eb;
  --white: #fff;
}
```

The shared container is the alignment anchor for every page section:

```css
.container {
  width: min(var(--container), calc(100% - 80px));
  margin: 0 auto;
}
```

Desktop uses a two-column hero, four-column product/category/feature grids, and two-column About, FAQ, and Contact layouts. The page uses full-width color bands for section identity while content stays aligned to the shared container.

Buttons use semantic `<button>` elements, links use anchors, and form controls have visible labels. Focusable controls inherit browser focus behavior and use border changes on field focus.

## Responsive Breakpoints

- `1200px`: container naturally caps at `1180px`.
- `992px`: product and category grids switch to two columns; footer compresses.
- `768px`: mobile navigation panel, stacked hero, stacked About / FAQ / Contact, and compact section spacing.
- `576px`: single-column products/categories/features/forms, full-width hero buttons, compact footer.

Images use responsive widths and `display`/object-fit rules to avoid layout overflow. The page root uses `overflow: hidden` to prevent decorative visual elements from creating horizontal scrolling.

## Assets

Existing assets remain in `public/images` and are referenced from the site root:

```jsx
<img src="/images/shoes.png.png" alt="White and red Nike running shoe" />
```

Never use `/public/images/...` in a browser URL. All meaningful images have descriptive alternative text; decorative category images use an empty alt value.

## Accessibility and Motion

- Semantic header, nav, main, section, article, form, and footer elements are used.
- Mobile menu and FAQ buttons expose `aria-expanded` state.
- Form status and validation messages use `role="status"` or `role="alert"`.
- Images have meaningful alternative text where they convey content.
- The newsletter input has a screen-reader-only label.
- `prefers-reduced-motion` disables or minimizes transitions and animations.

## Known Limitations

- Cart state is intentionally frontend-only and resets on refresh.
- Login, social links, product detail links, shipping, returns, and size-guide links are presentation anchors until real destinations are added.
- Contact and newsletter submissions are not sent to a backend.
- Product cards reuse the available shoe assets because the repository does not contain four distinct product photos.
- There are no automated end-to-end tests yet.

## Production

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static hosting provider. Add the hosting provider's SPA fallback configuration if client-side routes are introduced later.
