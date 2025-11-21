/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Italian Faience Palette (Refined)
        'dusk-blue': '#2F4A6D',         // PRIMARY - Buttons, titles, nav
        'harvest-gold': '#D89A2B',      // SECONDARY - Accents, badges, CTAs
        'terracotta': '#C36A43',        // ACCENT WARM - Small highlights only
        'bone': '#E6D9C8',              // BG MAIN - Primary background
        'olive-bark': '#655026',        // ACCENT DEEP - Footer, dividers
        'text-primary': '#1A1A1A',      // Main text
        'text-secondary': '#4A4A4A',    // Muted text
        // Legacy colors (backup)
        'faience-blue': '#2F4A6D',
        'toscane-yellow': '#F9C434',
        'cream': '#F5F1E8',
        'deep-brown': '#4A3728',
        'nordic-blue': '#8BA5B0',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
