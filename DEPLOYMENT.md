# Quo Assignment - Deployment Guide

## Local Development

The project has been created and is running at: `http://localhost:5173/`

### Project Structure
- **Framework**: React with Vite
- **Styling**: Tailwind CSS v4 with @tailwindcss/postcss
- **Components**: 
  - Header (navigation and branding)
  - Hero (main headline with animated circles)
  - TeamSection (6 team members)
  - OfferSection (4 value propositions)
  - CollaborationSection (partnership messaging)
  - Newsletter (email subscription)
  - Footer (links and social)

### Features Implemented
✅ Responsive design (mobile, tablet, desktop)
✅ Tailwind CSS styling with custom gradients
✅ Animated elements (fade-in, bounce, scale on hover)
✅ Clean component structure
✅ Newsletter subscription form
✅ Footer with multiple link sections

## Deployment to Vercel

### Step-by-Step Instructions

1. **Push to GitHub**
   - Create a new repository on GitHub (e.g., `assignment-react`)
   - In project directory, add remote and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/assignment-react.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub account
   - Click "Add New" → "Project"
   - Select your `assignment-react` repository
   - Vercel will auto-detect it's a Vite project
   - Click "Deploy"
   - Your site will be live at: `https://assignment-react.vercel.app`

### Alternative: Direct Vercel Deployment

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy from project directory:
   ```bash
   vercel
   ```

3. Follow the prompts to deploy

## Project Files Location
- **Source Code**: `D:\assignment-react\`
- **Components**: `D:\assignment-react\src\components\`
- **Styles**: 
  - Tailwind config: `tailwind.config.js`
  - CSS animations: `src/App.css`
  - Global styles: `src/index.css`

## Build Command
```bash
npm run build
```

## Production Build Output
The build will be optimized and output to `dist/` folder, ready for deployment.
