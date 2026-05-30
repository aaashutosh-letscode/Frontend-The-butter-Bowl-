# The Butter Bowl

Premium North Indian cuisine restaurant website — React, React Router, modular CSS.

## Quick start

```bash
cd the-butter-bowl
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  assets/          Logo and static assets
  components/      Reusable UI (Navbar, Footer, DishCard, etc.)
  pages/           Route pages (Home, Menu, About, Gallery, Contact, Order)
  styles/          Global CSS variables and base styles
  data/            Menu, gallery, testimonials, brand content
  routes/          React Router configuration
  context/         Cart state for Order Online
```

## Brand assets

Replace `src/assets/logo.svg` with your final logo file to match brand guidelines exactly.

## Pages

| Route     | Page          |
|-----------|---------------|
| `/`       | Home          |
| `/menu`   | Menu          |
| `/about`  | Our Story     |
| `/gallery`| Gallery       |
| `/contact`| Contact       |
| `/order`  | Order Online  |
