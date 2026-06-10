# Quo - Assignment Website

A modern, responsive React website showcasing an innovative collaborative platform with team members, services, and newsletter subscription.

## 🚀 Quick Start

### Prerequisites
- Node.js 26+ 
- npm

### Installation

```bash
cd assignment-react
npm install
npm run dev
```

Visit `http://localhost:5173/` to see the site in action.

## 📋 Project Overview

### Pages & Sections
1. **Header** - Navigation bar with Quo branding and CTA button
2. **Hero Section** - Eye-catching headline with animated colored circles
3. **Team Section** - 6 team members with colorful circles and roles
4. **What We Offer** - 4 value propositions (Innovation, Learning, Community, Excellence)
5. **Collaboration** - Partnership messaging with visual hierarchy
6. **Newsletter** - Email subscription with success feedback
7. **Footer** - Comprehensive link structure and social icons

### Design Features
- 🎨 **Gradient Design** - Indigo, pink, and purple gradients throughout
- ✨ **Smooth Animations** - Fade-in effects, hover states, and bounce animations
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🎯 **Accessibility** - Semantic HTML and proper heading hierarchy

## 🛠 Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first styling
- **@tailwindcss/postcss** - PostCSS plugin for Tailwind

## 📦 Build

Create optimized production build:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🚀 Deployment

### Deploy to Vercel

1. Push to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/assignment-react.git
git push -u origin main
```

2. Deploy on [Vercel](https://vercel.com):
   - Connect your GitHub repository
   - Vercel auto-detects Vite configuration
   - Click Deploy
   - Get live URL (e.g., `https://assignment-react.vercel.app`)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📐 Component Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── TeamSection.jsx
│   ├── OfferSection.jsx
│   ├── CollaborationSection.jsx
│   ├── Newsletter.jsx
│   └── Footer.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to modify the color scheme:
```javascript
colors: {
  'primary': '#6366f1',
  'secondary': '#ec4899',
  // ... add more colors
}
```

### Content
Update text in individual component files (e.g., `src/components/TeamSection.jsx`)

### Animations
Modify animation keyframes in `src/App.css`

## 📝 License

Assignment project created for evaluation purposes.
