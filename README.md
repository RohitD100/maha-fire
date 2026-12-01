
# Maha Fire & Safety Solutions

A modern, responsive business website for **Maha Fire & Safety Solutions**, built with Next.js, TypeScript and modern CSS.

The website showcases the company's fire protection services, completed projects, business information and contact details while allowing customers to submit enquiries.

---

## About the Company

Maha Fire & Safety Solutions is a fire protection and industrial safety solutions provider established in 2009.

The company offers comprehensive fire safety services, including system design, installation, maintenance, consultancy, safety audits and industrial safety products.

**Company Details**

- Company: Maha Fire & Safety Solutions
- Established: 2009
- Location: MIDC Waluj, Chhatrapati Sambhajinagar, Maharashtra, India
- Email: maharashtrafire101@gmail.com
- Contact: +91 9922410372 / +91 9595555070

---

## Features

### Website Pages

- Home Page
- About Us
- Services
- Projects
- Contact Us
- Privacy Policy

### Main Features

- Modern and responsive website design
- Mobile, tablet and desktop compatibility
- Reusable modular React components
- Smooth animations and transitions
- Interactive navigation menu
- Services and project showcases
- Company information and vision/mission sections
- Contact enquiry form
- Email enquiry integration
- Google Maps location integration
- Social media links
- SEO-friendly metadata
- Responsive footer and navigation

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI development |
| TypeScript | Type safety |
| CSS3 | Styling and responsive layouts |
| Lucide React | Icons |
| React Simple Icons | Social media icons |
| Next.js Image | Image optimization |
| Next.js Link | Client-side navigation |

---

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd maha-fire
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open your browser:

http://localhost:3000

---

## Project Structure

```text
maha-fire/
│
├── public/
│   └── images/
│       ├── logo.png
│       ├── hero/
│       ├── projects/
│       ├── services/
│       └── about/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   ├── services/
│   │   │   └── page.tsx
│   │   │
│   │   ├── projects/
│   │   │   └── page.tsx
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   │
│   │   └── privacy-policy/
│   │       └── page.tsx
│   │
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Projects.tsx
│       ├── Services.tsx
│       ├── About.tsx
│       ├── ContactCTA.tsx
│       ├── Footer.tsx
│       └── ScrollToTop.tsx
│
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

*Note: The structure above represents the intended organization. Adjust it to match the actual files in your project.*

---

## Contact Form Configuration

The contact form is intended to send customer enquiries directly to the company's business email.

For email integration, you can use:

- Nodemailer
- SMTP email service
- Next.js API routes or Route Handlers

Configure your email credentials inside `.env.local`.

Example:

```env
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASSWORD=your-email-password

BUSINESS_EMAIL=maharashtrafire101@gmail.com
```

**Important:** Never expose SMTP credentials in frontend components or commit `.env.local` to GitHub.

---

## Google Maps Integration

The Contact page includes an embedded Google Maps section to help visitors locate the company's head office.

Location:

Plot No. C-112, Near More Chowk,  
MIDC Waluj, Chhatrapati Sambhajinagar,  
Maharashtra - 431136, India.

For accurate navigation, use the verified Google Maps location embed URL.

---

## Available Scripts

Run these commands from the project directory.

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run start` | Start production server |
| `npm run lint` | Run linting if configured |

---

## Responsive Design

The website is designed for different screen sizes.

- Desktop: 1440px and above
- Laptop: 1024px
- Tablet: 768px
- Mobile: 390px
- Small Mobile: 320px

---

## SEO

The website includes:

- Page-specific metadata
- SEO-friendly page titles
- Meta descriptions
- Semantic HTML structure
- Descriptive image alt attributes
- Search-engine-friendly URLs

---

## Deployment

The application can be deployed using Vercel.

### Recommended Deployment Steps

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.
5. Connect your custom domain.
6. Verify all pages, forms and navigation.

Production build:

```bash
npm run build
```

---

## Contact Information

**Maha Fire & Safety Solutions**

Everything About Fire & Safety.

- Address: Plot No. C-112, Near More Chowk, MIDC Waluj, Chhatrapati Sambhajinagar, Maharashtra - 431136
- Email: maharashtrafire101@gmail.com
- Phone: +91 9922410372
- Alternate Phone: +91 9595555070
- Landline: 0240-2991650

---

## Copyright

© 2026 Maha Fire & Safety Solutions. All Rights Reserved.

Website developed for Maha Fire & Safety Solutions.
