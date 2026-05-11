# Premium Personal Portfolio

A modern single-page portfolio built with Next.js 15, React, Tailwind CSS, Framer Motion, React Icons, and EmailJS.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## EmailJS

Create `.env.local` and add your EmailJS values:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

The contact form shows a local success toast if EmailJS keys are not configured, so the UI remains demo-ready.
