# Musraf Ali — Flutter Developer Portfolio

A premium, recruiter-focused portfolio built with React, Tailwind CSS, and Framer Motion.
The design leads with a phone-bezel mockup and a Flutter-blue palette so "Flutter Developer"
registers before a single word is read, then supports it with full-stack range further down.

## Stack

- **React 18** + **Vite** — fast dev server and build
- **Tailwind CSS** — utility-first styling, custom design tokens in `tailwind.config.js`
- **Framer Motion** — scroll reveals, hero entrance, hover micro-interactions
- **react-icons** — icon set (Feather icons)
- **@emailjs/browser** — optional contact form email delivery (see below)

## Getting started

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build      # production build to /dist
npm run preview    # preview the production build locally
```

## Project structure

```
src/
  components/       # one component per section (Hero, About, TechStack, Projects, ...)
  context/           # ThemeContext — dark/light mode toggle
  hooks/             # useReveal — scroll-triggered reveal animations
  data/content.js    # ALL portfolio copy and structured data lives here
  App.jsx            # assembles the sections
  main.jsx           # React entry point
  index.css          # Tailwind layers + a few global component classes
```

## Editing your content

Everything text-based — your bio, project descriptions, tech stack, experience,
services — lives in **`src/data/content.js`**. Update that one file and every
section that uses it updates automatically. No need to touch component files
unless you're changing layout or behavior.

## Adding real project screenshots

Right now project "screenshots" are mocked UI rendered live inside a phone
bezel (`src/components/PhoneMockup.jsx`) — no real screenshots needed to look
polished. When you have real app screenshots, drop them in `public/screenshots/`
and swap the relevant `<PhoneMockup variant="..." />` usage in
`ProjectCard.jsx` for an `<img>` inside the same bezel markup.

## Wiring up the contact form (EmailJS)

The contact form works out of the box via a `mailto:` fallback. To send
messages directly without opening the visitor's email client:

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Create an Email Service and an Email Template.
3. Open `src/components/Contact.jsx` and replace:
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   - `EMAILJS_PUBLIC_KEY`

   with the values from your EmailJS dashboard.

## Resume download

Place your resume PDF at `public/resume-musraf-ali.pdf` — the "Download Resume"
button in the hero already points at that path.

## Deploying

This is a static Vite build — deploy the `/dist` folder to Netlify, Vercel,
GitHub Pages, or any static host after running `npm run build`.
