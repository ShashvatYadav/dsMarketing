# DS Marketing - Coffee Machines Website

A beautiful, modern website for DS Marketing's coffee machine business built with React + Vite.

## Features

- 🎨 Aesthetic, premium design with coffee-themed animations
- 📱 Fully responsive for all devices
- 💬 WhatsApp integration for all inquiries
- ✉️ Email contact option
- ⚡ Fast loading with Vite
- 🎭 Smooth animations and transitions
- ☕ Coffee bean decorations and steam animations

## Contact Information

- **WhatsApp**: +91 9026543006
- **Email**: shashvtyadav945@gmail.com

## Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

The site will open at `http://localhost:3000`

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## WhatsApp Integration

All buttons and product cards are configured to open WhatsApp with pre-filled messages:

- Main CTA buttons: General inquiry
- Product cards: Product-specific inquiry

## Customization

### To modify products:

Edit the `products` array in `src/App.jsx`

### To change contact details:

Update `whatsappNumber` and `email` constants in `src/App.jsx`

### To adjust colors:

Modify Tailwind classes or CSS variables in `src/index.css`

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)
- Google Fonts (Cormorant Garamond, Questrial)

## Deployment

This site can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and deploy the `dist` folder.

---

Built with ☕ by DS Marketing
