# Bhagabati Enterprises

A modern, responsive, single-page React website for **Bhagabati Enterprises** — a premier construction, real estate development, and civil infrastructure builder backed by an in-house team of certified architects, civil engineers, structural specialists, and MEP/project engineers.

## Live Links
- **Production Website (Custom Domain):** https://www.bhagabatient.com
- **Firebase Hosting URL:** https://bhagabati-enterprises.web.app
- **Source Repository:** https://github.com/MrShibu0/bhagabati-enterprises

---

## Tech Stack
- **Frontend Framework:** React `18.3` (`JSX`, functional components & hooks)
- **Build Tool:** Vite (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS `3.4` + PostCSS + Autoprefixer
- **Icons:** `lucide-react` + custom geometric `BE` SVG crest monogram & favicon
- **Typography:** Google Fonts — `Playfair Display` (serif headings) & `Plus Jakarta Sans` / `Inter` (body copy)
- **Hosting & CDN:** Firebase Hosting (`bhagabati-enterprises`)

---

## Design & Color Palette (Royal Formal Theme)

| Role | Color | Hex |
| :--- | :--- | :--- |
| **Primary Background (Dark Sections)** | Deep Royal Navy | `#0B192C` |
| **Primary Background (Light Sections)** | Crisp Alabaster | `#F8F9FA` |
| **Primary Accent (CTAs, Borders, Highlights)** | Champagne / Metallic Gold | `#D4AF37` |
| **Secondary Accent (Cards & Containers)** | Slate Blue | `#1E3E62` |
| **Light-Section Body Text** | Charcoal | `#1A1A1A` |
| **Subheadings & Badges** | Muted Gold | `#C5A059` |
| **Dark-Section Text** | Pure White | `#FFFFFF` |

---

## Key Sections & Features

1. **Sticky Navbar (`src/components/Navbar.jsx`) & Custom Crest (`src/components/BrandMonogram.jsx`, `public/favicon.svg`)**
   - Gold `BE` architectural monogram crest paired with navigation links (`Home`, `About`, `Projects`, `Services`, `Team`, `Why Us`, `Contact`).
   - Gold-bordered **Request a Quote** CTA button that pre-populates and scrolls smoothly to the inquiry form.
   - Fully responsive mobile hamburger drawer with scrollable overflow support.

2. **Hero Section (`src/components/HeroSection.jsx`) & Overlapping Metrics Bar (`src/components/MetricsBar.jsx`)**
   - Full-viewport twilight architectural skyline background with a Deep Royal Navy gradient overlay and subtle architectural grid.
   - Highlights in-house COA-licensed architects, civil engineers, structural specialists, and MEP/project engineers.
   - Floating trust bar displaying: **15+ Years of Excellence**, **40+ Landmark Projects**, **100% Structural & MEP Compliance**, and **RERA Certified & COA Licensed**.

3. **About Us (`src/components/AboutSection.jsx`)**
   - Split layout pairing framed interior atrium photography with company heritage (Est. 2011), leadership philosophy, and core values (integrated architectural rigor, direct engineer site supervision, and transparent BOQ pricing).

4. **Filterable Featured Projects & Specifications Modal (`src/components/ProjectsSection.jsx`, `src/components/ProjectModal.jsx`)**
   - Interactive category tabs: `All`, `Residential`, `Commercial`, and `Infrastructure`.
   - Project cards featuring hover image zoom, location tags, status badges (`Completed` / `Ongoing`), square footage, and in-house supervision tags.
   - Accessible specification modal (`Escape` / backdrop close) displaying **Total Area**, **Elevation**, **Timeline**, **RERA / Registration ID**, **Architectural Specifications**, **Structural & MEP Specifications**, and an **Inquire About Similar Project** CTA.

5. **Integrated Core Services Grid (`src/components/ServicesSection.jsx`)**
   - Responsive `3×3` grid covering 9 disciplines:
     - Architectural Planning & 3D Elevation
     - Civil & Structural Engineering
     - MEP & Quality Control
     - Residential Luxury Apartments
     - Commercial Complexes
     - Turnkey Construction
     - Interior Architecture
     - Renovation & Restoration
     - Land Development

6. **In-House Engineering Team (`src/components/EngineeringTeamSection.jsx`)**
   - Royal Navy section showcasing the four core in-house departments:
     - **Principal Architects** (concept design, Vastu-compliant layouts, 3D elevations, spatial aesthetics)
     - **Senior Civil Engineers** (site execution, geotechnical soil testing, deep foundations, daily QC)
     - **Structural Engineers** (seismic Zone-IV/V load analysis, post-tensioned RCC & composite steel framing, NDT)
     - **MEP & Project Engineers** (electrical, hydro-pneumatic plumbing, HVAC, fire safety, CPM schedule & BOQ control)

7. **Quality Assurance / Why Choose Us (`src/components/WhyChooseUsSection.jsx`)**
   - Deep Royal Navy contrast cards on Alabaster highlighting **Direct Engineer Supervision**, **Structural Safety Audits** (72-point NDT & cube tests), **Architectural & Vastu Precision**, and **Transparent BOQ Pricing**.

8. **Interactive Cost Estimator & Site Visit Form (`src/components/EstimatorAndContactSection.jsx`)**
   - **Construction Cost Estimator:**
     - Plot Area numeric input & interactive slider (`500`–`50,000` sq. ft.).
     - Elevation Scope selector (`G+1`, `G+2`, `G+3`).
     - Construction Specification tiers: `Standard` (`₹1,950/sq. ft.`), `Premium` (`₹2,650/sq. ft.`), and `Luxury` (`₹3,650/sq. ft.`).
     - Optional **Architectural & Structural Design Package** switch (`₹125/sq. ft.`) covering 2D Vastu plans, 3D elevation, and seismic/MEP drawings.
     - Live breakdown (`Structure 54%`, `Finishes 32%`, `MEP & Fit 14%`, plus optional `Arch & Struct` design fee) with one-click **Transfer Estimate to Inquiry Form**.
   - **Site Visit / Quote Form:** Client-side validation for name, email, 10-digit phone, preferred visit date, project category, and requirements, generating an instant confirmation receipt with a reference ID.

9. **Footer (`src/components/Footer.jsx`)**
   - Deep Royal Navy footer with Slate Blue corporate headquarters card, RERA registration, quick navigation links, contact details, social links, and back-to-top anchor.

---

## Project Structure

```text
bhagabati-enterprises/
├── public/
│   ├── favicon.svg                 # BE gold crest SVG favicon
│   └── images/                     # Local architectural & project photography
│       ├── hero-architecture.jpg
│       ├── about-heritage.jpg
│       ├── project-res-1.jpg
│       ├── project-res-2.jpg
│       ├── project-com-1.jpg
│       ├── project-com-2.jpg
│       ├── project-inf-1.jpg
│       └── project-inf-2.jpg
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx
│   │   ├── BrandMonogram.jsx
│   │   ├── EngineeringTeamSection.jsx
│   │   ├── EstimatorAndContactSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── MetricsBar.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ServicesSection.jsx
│   │   └── WhyChooseUsSection.jsx
│   ├── data/
│   │   └── siteData.js             # Portfolio, services, team, estimator & contact data
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .firebaserc                     # Default Firebase project (bhagabati-enterprises)
├── .gitignore
├── firebase.json                   # Firebase Hosting SPA rewrites & asset cache headers
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## Local Development

### Prerequisites
- Node.js `v18+` (verified with `v24.12.0`) and `npm`

### Setup & Run
```bash
# Install dependencies
npm install

# Start local Vite dev server
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Firebase Hosting Deployment

The project is configured via [firebase.json](firebase.json) and [.firebaserc](.firebaserc) to serve the `dist/` build directory with SPA routing (`** -> /index.html`) and immutable cache headers for `/assets/**`.

```bash
# Build production bundle
npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting --project bhagabati-enterprises
```

---

## Customization
- **Content, Projects, Services, Team & Pricing Rates:** Edit [src/data/siteData.js](src/data/siteData.js).
- **Theme Colors & Fonts:** Update [tailwind.config.js](tailwind.config.js) and [index.html](index.html).
- **Imagery & Branding:** Replace images inside `public/images/` or update the crest in [src/components/BrandMonogram.jsx](src/components/BrandMonogram.jsx) and [public/favicon.svg](public/favicon.svg).
