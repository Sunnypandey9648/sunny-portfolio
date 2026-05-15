# Sunny Pandey — Portfolio Website

A premium, modern portfolio built with **React + Vite** featuring a dark luxury tech aesthetic.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Hero, About, Skills, Experience, Projects, Testimonials, Contact, Marquee
│   └── ui/              # ScrollProgress, BackToTop
├── data/
│   └── portfolioData.js # All content — edit this to update the site
├── hooks/
│   ├── useScrollspy.js  # Active nav section detection
│   └── useInView.js     # Intersection Observer for animations
├── utils/
│   └── helpers.js       # scrollToSection, form validation, clipboard
└── index.css            # Global design system (CSS variables, utilities)
```

## 🎨 Design System

- **Fonts**: Syne (display/headings) + DM Sans (body) + JetBrains Mono (code)
- **Colors**: Dark navy base with cyan, blue, purple, green accents
- **Animations**: CSS transitions, canvas particle network, typewriter effect

## ✏️ How to Customize

### Update Your Info
Edit `src/data/portfolioData.js`:
- `personalInfo` — name, email, phone, links
- `experiences` — work history
- `projects` — portfolio projects
- `skills` — tech stack with proficiency levels
- `testimonials` — reviews

### Add Your Photo
Replace the `SP` initials avatar in `About.jsx` with:
```jsx
<img src="/your-photo.jpg" alt="Sunny Pandey" className="about__avatar-img" />
```
Place the image in the `public/` folder.

### Enable Contact Form
Install EmailJS:
```bash
npm install emailjs-com
```
In `Contact.jsx`, replace the simulation with:
```js
import emailjs from 'emailjs-com'
// emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'USER_ID')
```

### Add Your Resume
Place `Sunny_Pandey_Resume_2026.pdf` in the `public/` folder.

## 🗂️ Sections
1. **Hero** — Animated intro with canvas particles, typewriter, stats
2. **Marquee** — Scrolling tech stack ticker
3. **About** — Bio, education, highlights
4. **Skills** — Tabbed skill bars and cards (Languages, Frontend, Backend, Cloud)
5. **Experience** — Interactive timeline with company panels
6. **Projects** — Filterable project grid with category filters
7. **Testimonials** — Review carousel with author selector
8. **Contact** — Validated contact form + info cards

## 🛠️ Tech Stack
- React 18
- Vite 5
- Vanilla CSS with CSS Custom Properties (no Tailwind dependency)
- Intersection Observer API (no scroll animation libraries needed)
- Canvas API (particle animation in Hero)
