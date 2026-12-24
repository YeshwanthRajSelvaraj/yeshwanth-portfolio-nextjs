<p align="center">
  <img src="public/images/yeshwanth-original.jpeg" alt="Yeshwanth Raj Selvaraj" width="160" style="border-radius: 50%;" />
</p>

<h1 align="center">Yeshwanth Raj Selvaraj — Portfolio</h1>

<p align="center">
  <strong>AI Research Engineer · Quantum Computing Researcher · Cloud Security Engineer</strong>
</p>

<p align="center">
  <a href="https://github.com/YeshwanthRajSelvaraj"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/yeshwanth-raj-selvaraj-153796248/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://www.credly.com/users/yeshwanth-raj-selvaraj"><img src="https://img.shields.io/badge/Credly-FF6B00?style=for-the-badge&logo=credly&logoColor=white" alt="Credly" /></a>
  <a href="mailto:yeshselva1@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat-square&logo=framer" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000?style=flat-square&logo=vercel" alt="Vercel" />
</p>

---

## 🌐 Live Site

> **[yeshwanth-portfolio-nextjs.vercel.app](https://yeshwanth-portfolio-nextjs.vercel.app)**

---

## ✨ Overview

A high-performance, research-grade personal portfolio built with **Next.js 15**, **TypeScript**, and **Framer Motion**. Designed to showcase AI research, quantum computing work, cloud security engineering, and software development experience through a premium, interactive interface.

### Key Highlights

- 🎨 **Dark/Light Theme** — Smooth theme toggling with CSS custom properties and `localStorage` persistence
- 🧬 **Neural & Quantum Particle Fields** — Real-time canvas-based particle animations (neural mesh + quantum orbital particles)
- ✍️ **Role Typewriter** — Animated role cycling with `AnimatePresence` transitions
- 📊 **Interactive Data Visualizations** — Animated bar charts, donut charts, and counters with intersection observer triggers
- 🗺️ **Technical Capabilities Map** — Interactive constellation-style skill visualization with hover-connected graph
- 🔬 **Research Timeline** — Multi-phase research progress tracker with animated status indicators
- 📱 **Fully Responsive** — Mobile-first design with dedicated navigation rail on desktop
- ⚡ **Recruiter Mode** — One-click summary view for quick professional assessment
- 🎯 **Scroll Progress Bar** — Spring-physics scroll indicator with glow effect
- 🖱️ **Cursor Aura** — Ambient cursor-following light effect
- ♿ **Accessible** — Respects `prefers-reduced-motion`, focus-visible outlines, semantic HTML

---

## 🏗️ Architecture

```
yeshwanth-portfolio-nextjs/
├── app/
│   ├── globals.css          # Design system: tokens, components, animations
│   ├── layout.tsx           # Root layout with fonts, metadata, JSON-LD
│   └── page.tsx             # Main page composing all sections
├── components/
│   ├── Hero.tsx             # Landing section with portrait & role cycling
│   ├── About.tsx            # Bio & professional summary
│   ├── Education.tsx        # Academic timeline (B.Tech & HSSC)
│   ├── Experience.tsx       # Professional experience cards
│   ├── Research.tsx         # Active research & publications
│   ├── Projects.tsx         # Systems and research projects
│   ├── Systems.tsx          # Six demos, measurements and source links
│   ├── Skills.tsx           # Technical skill grid
│   ├── Certifications.tsx   # Grouped certification display (18 certs)
│   ├── Achievements.tsx     # Awards & recognitions
│   ├── Contact.tsx          # Contact form + social links
│   ├── Nav.tsx              # Responsive navigation rail
│   ├── AppEffects.tsx       # Canvas particles, scroll bar, cursor aura
│   ├── ProfilePortrait.tsx  # Animated portrait with glow effects
│   ├── RecruiterMode.tsx    # Quick-view professional summary
│   ├── GithubStats.tsx      # Optional GitHub stats (not mounted on the homepage)
│   ├── EngineeringImpactDashboard.tsx  # Impact metrics visualization
│   ├── TechnicalCapabilitiesMap.tsx    # Interactive skill graph
│   ├── ThemeToggle.tsx      # Dark/light mode switch
│   ├── Footer.tsx           # Footer component
│   └── ui/
│       ├── AnimatedBarChart.tsx    # Scroll-triggered bar chart
│       ├── AnimatedCounter.tsx     # Counting animation
│       ├── AnimatedDonutChart.tsx  # SVG donut chart
│       ├── ResumeButton.tsx       # Download resume CTA
│       └── SocialLink.tsx         # Social icon with tooltip
├── lib/
│   └── data.ts              # Profile data, types and research projects
├── public/
│   ├── images/              # Profile photos
│   └── resume.pdf           # Downloadable resume
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind with custom design tokens
├── tsconfig.json            # TypeScript configuration
└── postcss.config.js        # PostCSS with Tailwind & Autoprefixer
```

---

## 🎨 Design System

The portfolio uses a carefully crafted design system with CSS custom properties:

| Token | Dark Mode | Light Mode | Purpose |
|-------|-----------|------------|---------|
| `--void` | `#0A0B0E` | `#FAFBFC` | Background |
| `--panel` | `#131419` | `#FFFFFF` | Card surfaces |
| `--parchment` | `#F4F2EC` | `#091E42` | Primary text |
| `--signal` | `#C97A3D` | `#0C66E4` | Accent / CTA |
| `--slate` | `#B4B6BE` | `#42526E` | Secondary text |
| `--ok` | `#6FA888` | `#216E4E` | Status indicators |

### Typography
- **Display**: Space Grotesk — headings & hero text
- **Body**: Inter — readable body copy
- **Mono**: Geist Sans — code, labels, eyebrows

### Animations
- Neural mesh canvas (48 connected particles)
- Quantum orbital particle field
- Aurora gradient drift
- Portrait breathing & glow rotation
- Spring-physics scroll progress
- Intersection-triggered section reveals

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/YeshwanthRajSelvaraj/yeshwanth-portfolio-nextjs.git

# Navigate to project directory
cd yeshwanth-portfolio-nextjs

# Install dependencies
npm ci

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Verify the project showcase

Open [the Projects section](http://localhost:3000/#projects) and check the six demo, benchmark and source links. `app/page.tsx` loads `Projects.tsx`, which renders `Systems.tsx` before the research cards from `lib/data.ts`. Update the six measurements in `components/Systems.tsx` when their linked benchmarks change.

The initial build fetches fonts through `next/font/google`. No API key is required to render the homepage. The contact form opens the visitor's mail client via `mailto:`.

### Build for Production

```bash
npm run build
npm start
```

---

## 🌍 Deployment

This project is deployed on **Vercel** via GitHub integration.

Every push to the `main` branch triggers an automatic deployment.

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 3 + Vanilla CSS |
| **Animations** | Framer Motion 11 |
| **Icons** | Lucide React |
| **Typography** | Geist Sans, Inter, Space Grotesk |
| **Deployment** | Vercel |
| **Linting** | ESLint (Next.js config) |

---

## 📊 Performance

- ⚡ **Static Generation** — Pre-rendered at build time for instant loads
- 🖼️ **Optimized Images** — Next.js Image with AVIF/WebP support
- 📦 **Code Splitting** — Automatic route-based chunking
- 🎯 **Content Visibility** — CSS `content-visibility: auto` for off-screen sections
- ♿ **Motion Preferences** — Animations disabled for `prefers-reduced-motion`

---

## 📬 Contact

**Yeshwanth Raj Selvaraj**

- 📧 [yeshselva1@gmail.com](mailto:yeshselva1@gmail.com)
- 📱 +91 8122995972
- 💼 [LinkedIn](https://www.linkedin.com/in/yeshwanth-raj-selvaraj-153796248/)
- 🐙 [GitHub](https://github.com/YeshwanthRajSelvaraj)
- 🏅 [Credly](https://www.credly.com/users/yeshwanth-raj-selvaraj)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Built with ❤️ by Yeshwanth Raj Selvaraj</sub>
</p>

---

If you find this project useful, please consider giving it a ⭐ star!
