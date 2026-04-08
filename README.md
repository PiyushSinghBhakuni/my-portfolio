# Personal Portfolio

A modern, responsive personal portfolio website for a BTech Computer Science student pursuing a career as a Software Engineer. Built with React and Tailwind CSS, with dark mode support and a clean, recruiter-friendly design.

## Features

- **Responsive**: Mobile-first, works on all screen sizes
- **Dark mode**: Toggle with system preference detection and persistence
- **Sections**: Hero, About, Skills, Projects, Achievements, Coding Profiles, Contact
- **Accessible**: Semantic HTML, ARIA labels, keyboard-friendly navigation
- **Smooth scrolling**: In-page navigation with smooth scroll behavior

## Tech Stack

- **React 18** (functional components)
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- No additional UI libraries—vanilla Tailwind only

## Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   ├── CodingProfiles.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── data/
│   │   └── portfolio.js      # Edit this file to add your content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## How to Run Locally

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Steps

1. **Clone or navigate to the project**
   ```bash
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or the port shown in the terminal).

4. **Build for production**
   ```bash
   npm run build
   ```
   Output will be in the `dist/` folder. Deploy this folder to any static hosting (Vercel, Netlify, GitHub Pages, etc.).

5. **Preview production build locally**
   ```bash
   npm run preview
   ```

## Customizing Your Content

All placeholder content is centralized in **`src/data/portfolio.js`**. Update:

- **name**, **title**, **intro**, **resumeUrl**
- **about** (professional summary)
- **skills** (by category)
- **projects** (title, problem, tech, github, live URLs)
- **achievements** (hackathons, technical, communication)
- **codingProfiles** (LeetCode, CodeChef, Codeforces, GitHub URLs)
- **contact** (email, LinkedIn, GitHub)

Replace `yourusername` and placeholder URLs with your real profiles and add a `resume.pdf` in the `public/` folder for the Download Resume button. The contact form is client-only by default; you can connect it to a backend or a service like Formspree/Netlify Forms for real submissions.

## Resume File

Place your resume PDF in the `public/` directory and name it `resume.pdf`, or change `resumeUrl` in `src/data/portfolio.js` to match your file path (e.g. `'/resume.pdf'`).

## License

MIT. Use freely for your personal portfolio.
