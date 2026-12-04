# Zainab — Next.js Developer Portfolio

A modern, responsive developer portfolio for **Zainab**, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Centralized Content Config**: Update your bio, stats, skills, projects, experience, and social links in one file: `src/data/portfolio.ts`.
- **Dark / Light Mode Toggle**: Persisted theme preference with a sleek dark default.
- **Interactive Project Filtering**: Filter projects by category (`All`, `Full-Stack`, `Frontend`, `AI & Tools`).
- **Contact Form + API Route**: Client-side and server-side validation via `src/app/api/contact/route.ts`.
- **Responsive & Accessible**: Mobile navigation drawer, keyboard-friendly controls, and `next/font/google` typography (`Inter` and `JetBrains Mono`).

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

- Edit `src/data/portfolio.ts` to replace the placeholder profile, projects, and experience with your own.
- Wire up an email service (such as Resend or Nodemailer) inside `src/app/api/contact/route.ts` to forward contact submissions to your inbox.
