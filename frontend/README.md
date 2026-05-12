# BD Claw Frontend

Modern, production-ready landing page for **BD Claw** — the open-source AI Git Agent.

## 🎨 Design

Inspired by the Claude.ai homepage with a clean, premium, minimalist aesthetic featuring:
- Fixed navbar with smooth scrolling
- Hero section with terminal preview
- Features grid
- How it works section
- Solutions/use cases
- Pricing tiers
- Comprehensive footer
- Dark/Light mode support
- Fully responsive (mobile-first)
- Smooth animations and micro-interactions

## 🚀 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Google Fonts** - Inter & Space Grotesk

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Fixed navigation bar
│   ├── Hero.jsx         # Hero section with terminal
│   ├── Features.jsx     # Feature cards grid
│   ├── HowItWorks.jsx   # Step-by-step guide
│   ├── Solutions.jsx    # Use cases
│   ├── Pricing.jsx      # Pricing tiers
│   └── Footer.jsx       # Multi-column footer
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles & Tailwind
```

## 🎨 Customization

### Colors
The primary color is orange (`#f97316`). Update in `tailwind.config.js`:

```js
colors: {
  primary: {
    DEFAULT: '#f97316', // Change this
    // ...
  },
}
```

### Fonts
Currently using Inter and Space Grotesk from Google Fonts. Update in `index.html` and `tailwind.config.js`.

### Content
All content is in the component files. Update text, links, and features as needed.

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Drag and drop dist/ folder to Netlify
```

## ✨ Features

- ✅ Dark/Light mode toggle
- ✅ Smooth scroll navigation
- ✅ Mobile hamburger menu
- ✅ Animated terminal preview
- ✅ Hover effects & transitions
- ✅ SEO-friendly meta tags
- ✅ Accessible (ARIA labels)
- ✅ Fast loading optimized

## 🔧 Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📄 License

MIT License - see [LICENSE](../LICENSE) for details.

## 🤝 Contributing

See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

---

**BD Claw** - Think fast, git faster 🦞
