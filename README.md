# EDC — Entrepreneurial Development Cell

<p align="center">
  <strong>Turn Ideas Into Impact.</strong>
</p>

<p align="center">
  A modern digital platform for the Entrepreneurial Development Cell (EDC), designed to showcase innovation, entrepreneurship, student initiatives, events, and the people driving them forward.
</p>

<p align="center">
  <a href="https://venturefest.vercel.app/">Venturefest'26</a> ·
  <a href="#features">Features</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#project-structure">Project Structure</a>
</p>

---

## About the Project

The **Entrepreneurial Development Cell (EDC)** website is the official digital presence of the EDC community at SRM Vadapalani.

The platform is designed to communicate the cell's vision, highlight entrepreneurial initiatives, showcase flagship events, introduce its leadership team, and provide visitors with an engaging way to explore the EDC ecosystem.

Rather than following a conventional college website layout, the project uses a modern, immersive interface with cinematic visuals, interactive components, and a technology-inspired design language.

**Core philosophy:**

> Build. Innovate. Collaborate. Launch.

## Features

### 1. Cinematic Homepage

- Bold typography and an immersive hero section.
- Custom EDC branding and logo integration.
- Cinematic background video with muted autoplay.
- Animated visual elements and atmospheric effects.
- Clear introductory messaging and navigation.
- Responsive layout for desktop, tablet, and mobile.

### 2. Modern Navigation

- Responsive navigation system.
- EDC logo and branding.
- Smooth navigation between website sections.
- Direct access to important pages and sections.
- Dedicated Join EDC call-to-action.

### 3. About EDC

Introduces the Entrepreneurial Development Cell, its purpose, vision, mission, and commitment to encouraging entrepreneurial thinking among students.

### 4. Initiatives

Showcases the different activities and opportunities supported by EDC.

The section highlights areas such as:

- Startup development
- Incubation
- Mentorship
- Innovation
- Pitching and demonstrations
- Entrepreneurship development

### 5. Events

A dedicated space for showcasing EDC events and activities.

**Featured event: Venturefest'26**

- Official flagship event showcase.
- Dedicated event card.
- Interactive event details popup.
- Event title and description.
- Event photo gallery support.
- Direct access to the official Venturefest portal.

Visit: https://venturefest.vercel.app/

The event architecture is designed to support additional events in the future through centralized event data.

### 6. Team & Leadership

Showcases the people behind EDC through an organized leadership structure.

The website presents:

- Cell Directors
- Cell Executives
- Cell Ambassadors

Team features include:

- Individual profile cards.
- Member photographs.
- Role and domain information.
- Reporting relationships.
- Responsibilities.
- Interactive profile details.
- Animated opening and closing interactions.

### 7. Archive

A dedicated section for preserving and showcasing EDC's activities, memories, and past work.

### 8. Contact & Join EDC

Provides visitors with a way to connect with the cell and explore opportunities to become part of the EDC community.

---

## Design Philosophy

The website follows a premium, dark, technology-inspired visual identity.

### Color Palette

| Color | Hex Code | Usage |
|---|---|---|
| Midnight Navy | `#020611` | Primary background |
| Deep Navy | `#061225` | Secondary surfaces |
| Deep Blue | `#003B7A` | Background gradients |
| Electric Blue | `#007BFF` | Highlights and interactions |
| Cyan | `#00CFFF` | Accent lighting |
| Crimson Red | `#FF1717` | Secondary accents |
| White | `#FFFFFF` | Primary typography |
| Silver | `#C7D0D9` | Secondary details |

### Visual Elements

- Dark atmospheric backgrounds.
- Subtle grid patterns.
- Blue and cyan lighting effects.
- Controlled red accents.
- Glass-inspired components.
- Large editorial typography.
- Cinematic transitions.
- Interactive cards and hover effects.

The design aims to balance visual impact, readability, accessibility, and performance.

---

## Technology Stack

The project is built using a modern frontend development stack.

| Technology | Purpose |
|---|---|
| Next.js | React-based web application framework |
| React | Component-based user interface |
| TypeScript | Type-safe development |
| CSS | Styling and responsive layouts |
| JavaScript / TypeScript | Application logic |
| GSAP / Existing animation libraries | Motion and animation, where used |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control |

*Refer to `package.json` for the exact dependencies and versions used in the current implementation.*

---

## Project Structure

The project follows a modular structure to keep components, pages, assets, and data organized.

```text
EDC-Website/
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── loading-screen.tsx
│   ├── navigation.tsx
│   └── ...
│
├── data/
│   ├── events.ts
│   └── ...
│
├── src/
│   └── team/
│       └── Team member images
│
├── public/
│   ├── branding/
│   ├── videos/
│   ├── events/
│   └── ...
│
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

*The structure above is representative. Actual directories and filenames may vary as the project evolves.*

---

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Deeps1970/entrepreneurship_development_cell.git
```

### 2. Navigate to the Project

```bash
cd entrepreneurship_development_cell
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit:

```text
http://localhost:3000
```

The development server supports hot reloading, so changes to the source files are reflected during development.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs the configured linting checks |

---

## Content Management

The project uses centralized data files wherever appropriate to make future updates easier.

### Events

Event information is maintained in:

```text
data/events.ts
```

This allows new events to be introduced without rewriting the entire Events component.

Event data can include:

- Event ID
- Event title
- Subtitle
- Category
- Description
- Cover image
- Gallery images
- External website URL

### Team

Team member information is maintained through the existing team data structure.

Team profiles can include:

- Name
- Designation
- Domain
- Profile image
- Reporting relationships
- Responsibilities

Team photographs are organized under:

```text
src/team/
```

Use the existing data structure and correct image mappings when updating member information.

---

## Branding & Assets

The website uses dedicated EDC and Venturefest'26 branding.

### EDC

The official EDC logo represents the permanent identity of the Entrepreneurial Development Cell.

### Venturefest'26

Venturefest'26 is showcased as the flagship EDC event.

Official website:

https://venturefest.vercel.app/

The supplied logo and event assets should be preserved in their original proportions and branding.

---

## Responsive Design

The website is designed to support different screen sizes.

| Device | Layout |
|---|---|
| Large Desktop | Full navigation and multi-column layouts |
| Desktop | Optimized section spacing and cards |
| Tablet | Adaptive grids and navigation |
| Mobile | Compact navigation and single-column layouts |

Responsive testing should cover:

- 1920 × 1080
- 1440 × 900
- 1280 × 720
- 1024 × 768
- 768 × 1024
- 430 × 932
- 390 × 844
- 375 × 812
- 360 × 800

---

## Performance & Accessibility

The project aims to maintain a smooth and accessible browsing experience.

Key considerations:

- Optimized image assets.
- Responsive image rendering.
- Muted background video playback.
- Controlled animations.
- Keyboard-accessible interactions.
- Semantic HTML elements.
- Appropriate image alternative text.
- Reduced-motion support where applicable.
- Avoidance of unnecessary horizontal overflow.

---

## Deployment

The website is designed for deployment using [Vercel](https://vercel.com/).

### Deployment Steps

1. Push the project to GitHub.
2. Sign in to Vercel.
3. Import the GitHub repository.
4. Configure the project settings.
5. Deploy the application.

Vercel automatically builds and deploys the project when new changes are pushed to the configured production branch.

---

## Future Enhancements

Potential improvements for future iterations include:

- Dynamic event management.
- Expanded event photo archives.
- More interactive team profiles.
- Entrepreneurship resources and learning materials.
- Startup showcase and project submissions.
- Registration and participation workflows.
- Improved content management.
- Additional accessibility and performance optimizations.

---

## Contributing

Contributions and improvements are welcome.

For project-related changes:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test the application locally.
5. Submit a pull request.

Please maintain the existing design language, component structure, and responsive behavior when contributing.

---

## Project Information

| Detail | Information |
|---|---|
| Project | EDC Official Website |
| Organization | Entrepreneurial Development Cell |
| Institution | SRM Vadapalani |
| Flagship Event | Venturefest'26 |
| Repository | `entrepreneurship_development_cell` |
| Hosting Platform | Vercel |
| Development Status | Actively evolving |

---

## Acknowledgements

Built with the vision of encouraging innovation, creativity, collaboration, and entrepreneurship among students.

**Entrepreneurial Development Cell — SRM Vadapalani**

<p align="center">
  <strong>TURN IDEAS INTO IMPACT.</strong>
</p>

<p align="center">
  <a href="https://venturefest.vercel.app/">Explore Venturefest'26 ↗</a>
</p>
