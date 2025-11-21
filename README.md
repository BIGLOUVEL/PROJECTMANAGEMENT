# Italian Fika Stockholm 🇮🇹☕🇸🇪

A stunning landing page for a temporary Italian pop-up café in Stockholm, bringing authentic Italian espresso culture to Swedish fika tradition.

## 🎨 Features

- **Elegant Design**: Warm terracotta, cream, and Nordic blue color palette
- **Smooth Animations**: Parallax effects, fade-ins, and scroll-based animations using Framer Motion
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Interactive Components**:
  - Animated hero section with parallax scrolling
  - Story section with cultural narrative
  - Experience cards with hover effects
  - SMART Goals with animated progress bars and counters
  - Image carousel gallery with thumbnails
  - Stakeholders & Partners showcase
  - Risks & Challenges timeline
  - Contact form with newsletter subscription
  - Sticky navigation with mobile menu

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Run the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📁 Project Structure

\`\`\`
projet/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── Navbar.tsx          # Sticky navigation bar
│   ├── HeroSection.tsx     # Hero with video background
│   ├── StorySection.tsx    # Cultural narrative section
│   ├── ExperienceSection.tsx  # 3 feature cards
│   ├── SMARTGoalsSection.tsx  # Interactive metrics
│   ├── GallerySection.tsx     # Image carousel
│   ├── StakeholdersSection.tsx # Partners showcase
│   ├── RisksSection.tsx       # Challenges timeline
│   ├── ContactSection.tsx     # Map & newsletter
│   └── Footer.tsx            # Site footer
├── public/
│   └── images/            # Place your images here
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies

\`\`\`

## 🎯 Customization Guide

### 1. Replace Placeholder Images

All images currently use Unsplash placeholders. Replace them with your actual photos:

- **Hero Section** ([HeroSection.tsx](components/HeroSection.tsx:25)): Replace background video/image
- **Story Section** ([StorySection.tsx](components/StorySection.tsx:45)): Add Italian café photos
- **Gallery Section** ([GallerySection.tsx](components/GallerySection.tsx:10-40)): Update \`galleryImages\` array with your photos
- **Contact Section** ([ContactSection.tsx](components/ContactSection.tsx:160)): Add Google Maps embed

### 2. Update Content

- **Hero Headline**: Edit in [HeroSection.tsx](components/HeroSection.tsx:30-35)
- **Story Text**: Customize in [StorySection.tsx](components/StorySection.tsx:50-70)
- **SMART Goals**: Update metrics in [SMARTGoalsSection.tsx](components/SMARTGoalsSection.tsx:10-50)
- **Contact Info**: Change address, email, dates in [ContactSection.tsx](components/ContactSection.tsx:80-120)

### 3. Add Partner Logos

Replace placeholder logos in [StakeholdersSection.tsx](components/StakeholdersSection.tsx:80-95)

### 4. Configure Map

Add your Google Maps embed code in [ContactSection.tsx](components/ContactSection.tsx:155-170)

### 5. Connect Newsletter Form

Implement email subscription logic in [ContactSection.tsx](components/ContactSection.tsx:15-25) handleSubmit function

### 6. Social Media Links

Update Instagram and Facebook URLs in:
- [GallerySection.tsx](components/GallerySection.tsx:180)
- [ContactSection.tsx](components/ContactSection.tsx:135-145)
- [Footer.tsx](components/Footer.tsx:60-85)

### 7. Colors & Typography

Customize in [tailwind.config.js](tailwind.config.js:8-17):
\`\`\`javascript
colors: {
  'terracotta': '#D4846A',
  'cream': '#F5F1E8',
  'deep-brown': '#4A3728',
  'nordic-blue': '#8BA5B0',
}
\`\`\`

## 🛠 Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Fonts**: Playfair Display (serif), Inter (sans-serif)

## 📱 Sections Overview

1. **Hero**: Full-screen video background with main headline
2. **Story**: Cultural narrative about Italian-Swedish coffee fusion
3. **Experience**: Three feature cards (Coffee, Fika, Pop-Up)
4. **SMART Goals**: Animated metrics with progress bars
5. **Gallery**: Interactive carousel with thumbnails
6. **Stakeholders**: Partner logos and collaborators
7. **Risks & Challenges**: Timeline-style presentation
8. **Contact**: Map, newsletter signup, social links
9. **Footer**: Site links, social media, branding

## 🎨 Design Philosophy

- **Minimal & Elegant**: Clean layouts with plenty of white space
- **Warm & Inviting**: Terracotta and cream tones evoke coffee warmth
- **Sophisticated**: Serif typography for luxury feel
- **Animated but Subtle**: Smooth transitions without overwhelming users
- **Cultural Fusion**: Balancing Italian passion with Nordic calm

## 📧 Support

For questions or issues, contact: hello@italianfikasthlm.com

## 📄 License

© 2026 Italian Pop-Up Café — A fusion of Italy & Sweden

---

**Crafted with ❤️ and espresso**
