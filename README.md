# Launchpad

**Your next opportunity starts here.**

Launchpad is a campus placement and career management web application built for college students to manage their placement profiles, verify drive eligibility in real time, submit applications, and monitor recruitment milestones.

**Live Demo:** https://ezmanish.github.io/LaunchPad/

---

## Key Features

- **Student Dashboard**: 4-column placement metric strip, profile completion tracker, recommended eligible drives, upcoming deadlines, recent activity feed, and an application pipeline chart.
- **Placement Profile & Resume Management**: Left-rail sectioned editor for Personal Info, Academic Records, Skills/Projects/Internships, and PDF resume upload (`.pdf`, max 5 MB) with inline validation and a sticky unsaved-changes bar.
- **Company Placement Drives**: Dual **Directory (Table) / Cards** view, segmented eligibility tabs (`All Drives`, `Eligible`, `Not Eligible`, `Closed`) with live counts, search, branch/CTC filters, and sorting.
- **Real-Time Eligibility Engine**: Evaluates saved CGPA, department, active backlogs, 10th/12th percentages, and deadlines against every drive—explaining exact ineligibility reasons and preventing duplicate or ineligible applications.
- **Application Tracking**: Searchable, filterable pipeline tracker across 7 stages (`Applied`, `Under Review`, `Shortlisted`, `Assessment`, `Interview`, `Selected`, `Rejected`) with a slide-over stage timeline drawer and labeled demo simulation controls.
- **Placement Analytics**: Campus-wide placement KPIs and Recharts visualizations (Department Placements, Package Distribution, Top Recruiting Companies, and Application Status Breakdown) backed by an illustrative demo dataset.
- **Settings**: Notification preferences, workspace density toggle, drive visibility controls, and 1-click Demo Data Reset.

---

## Tech Stack

- **HTML5 & JSX** — Semantic landmarks, accessible forms, tables, and dialogs
- **Pure CSS3** — Modular stylesheets (`variables.css`, `global.css`, `components.css`, `responsive.css`) with CSS custom properties, Flexbox, CSS Grid, and responsive media queries
- **JavaScript (ES6+)** — Eligibility engine, validation utilities, modular service layer, and `localStorage` persistence
- **React 18 + Vite** — Functional components, Context API, Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`)
- **React Router DOM v6** — Nested routes and custom 404 page
- **Lucide React & Recharts** — Crisp iconography and responsive data visualizations

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build
```

> **Note on Windows Application Control:** `package.json` includes an `overrides` entry mapping `rollup` to `@rollup/wasm-node` so Vite builds and runs cleanly without loading native `.node` addons.

---

## Project Structure

```text
src/
├── components/
│   ├── common/          # BrandLogo, CompanyMark, ConfirmDialog, EmptyState, StatusBadge, ToastContainer
│   └── layout/          # AppShell, Sidebar, TopHeader
├── context/             # LaunchpadContext (global state & LocalStorage sync)
├── data/                # Illustrative demo datasets (student, drives, applications, analytics)
├── pages/               # DemoEntry, Dashboard, Profile, CompanyDrives, DriveDetails, Applications, Analytics, Settings, NotFound
├── services/            # Modular service layer (storage, profile, drive, application, analytics)
├── styles/              # Modular CSS3 design system (variables, global, components, responsive)
└── utils/               # Eligibility engine, form/PDF validation, formatting helpers
```
