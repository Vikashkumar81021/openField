# Openfield Resource Center

A responsive informational website built with React, React Router, Tailwind CSS, Lucide, Framer Motion, and Vite.

Openfield is a sample organization. All organization descriptions, services, guides, and policy text are illustrative. The email address uses the reserved example.com domain. Replace the sample content with approved information before using the site.

## Local setup

Install Node.js 20.19+ or 22.12+ and npm, then run the following commands in the project directory.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

```bash
npm run lint
npm test
npm run build
npm run preview
```

The preview command serves the locally built files. No environment variables or database are required.

## Pages and features

- Home with topic navigation and featured guides
- About, including sample vision, mission, and objectives
- Searchable information library with topic filters and individual guides
- Services, FAQ accordion, contact, and privacy pages
- Responsive navigation, keyboard focus styles, reduced-motion support, and page-specific titles and descriptions
- Contact form validation and email-draft creation

The contact form creates a mailto link for the visitor’s email application. It does not send or store messages on a server. Replace the placeholder email before accepting inquiries. A backend is unnecessary for the current static content.

## Project structure

```text
public/
  images/             Optimized illustrative WebP images
  mark.svg            Site icon
src/
  components/Shared.jsx
  data/site.js        Organization details, categories, guides, services, FAQs
  pages/              Route-level pages
  main.jsx            App entry and routes
  styles.css          Tailwind import, design tokens, responsive styles
```

## Customization

1. Edit the organization details and sample content in `src/data/site.js`.
2. Replace the illustrative text in the About and Privacy pages with approved copy. Review the homepage, services, and contact language as well.
3. Supply the official email, and optionally a phone number and address. Set `isSample` to `false` after reviewing all content and removing sample notices where appropriate.
4. Replace the illustrative images in `public/images/` if desired.
5. Update the favicon in `public/mark.svg` and the brand component in `src/components/Shared.jsx` to match the organization’s identity.

## Image provenance

The two architectural images were generated using the built-in image generation tool and converted to WebP. They do not depict an actual organization or facility.

- `public/images/resource-center.webp` — Prompt: “A contemporary welcoming civic resource center, warm pale limestone and honey-colored timber architecture, large floor-to-ceiling glass windows, thoughtfully planted garden with ornamental grasses and a mature leafy tree, wide stone walkway. A couple of small distant casually dressed visitors seen from behind provide scale. High-end architectural editorial photography, realistic materials, subtle film grain. Landscape 3:2, eye-level architectural composition, soft late-afternoon sunlight, warm ivory and muted sage palette. No lettering, signage, logos, or watermarks.”
- `public/images/reading-room.webp` — Prompt: “A bright, refined contemporary public reading room and community learning space with warm oak bookshelves, a long shared table, soft cream upholstered chairs and broad windows looking onto leafy trees. Quiet natural daylight, pale limestone, sage green accents. High-end architectural editorial photography, realistic materials and perspective. Landscape 3:2 framing, no visible text, logos, or watermarks. No people.”
