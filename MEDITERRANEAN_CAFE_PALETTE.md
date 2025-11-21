# ☕ Mediterranean Italian Café - Color Palette Guide

## 🎨 Color System

### Primary Palette

```css
--cafe-warm-white: #FAF7F2;   /* Base / background main */
--cafe-bone: #E7DCCB;          /* Background secondary / blocks */
--cafe-olive: #6E6A48;         /* Accent earthy */
--cafe-caramel: #CE9D3F;       /* Accent warm / CTA */
--cafe-blue: #1E4477;          /* Mediterranean identity / highlights */
--cafe-dark-coffee: #3B241A;   /* Text & deep accents */
```

### Tailwind Classes

- `bg-warm-white` - Base background
- `bg-cafe-bone` - Secondary background
- `bg-cafe-olive` - Earthy accent
- `bg-cafe-caramel` - Warm CTA buttons
- `bg-cafe-blue` - Mediterranean highlights
- `bg-dark-coffee` - Footer, deep accents
- `text-dark-coffee` - All text (never pure black)
- `text-cafe-olive` - Muted/secondary text

## 📋 Usage Rules

### Backgrounds
✅ **Main page background**: `warm-white` (#FAF7F2)
✅ **Alternating sections**: warm-white → cafe-bone → warm-white
✅ **Cards on cafe-bone**: white (#FFFFFF) backgrounds
✅ **Footer**: dark-coffee (#3B241A)

### Buttons
**Primary CTA:**
- Background: `cafe-caramel`
- Text: `warm-white`
- Border-radius: pill (9999px)
- Hover: darken 8-10% + shadow

**Secondary:**
- Border: `cafe-blue`
- Text: `cafe-blue`
- Background: transparent or light blue overlay

### Typography
- **Headings (H1-H2)**: `text-dark-coffee` (never pure black)
- **Body text**: `text-dark-coffee`
- **Muted text**: `text-cafe-olive`
- **Links**: `text-cafe-blue` with `hover:text-cafe-caramel`

### Components

**Navbar:**
- Background: warm-white or cafe-bone
- Links: dark-coffee with hover:cafe-caramel
- Border: very subtle cafe-bone line

**Hero:**
- Gradient: `from-cafe-blue via-cafe-blue/95 to-cafe-bone`
- Title: white on blue background
- CTA: cafe-caramel button

**Cards:**
- Background: white on cafe-bone sections
- Border: 1px solid rgba(59,36,26,0.08)
- Title: dark-coffee
- Accent: cafe-caramel for tags/badges

**Footer:**
- Background: dark-coffee
- Text: cafe-bone for body, warm-white for headings
- Links hover: cafe-caramel

## 🔄 Restore Previous Palette

If you want to go back to the Italian Faience palette (Dusk Blue / Harvest Gold):

```bash
# See RESTORE_FAIENCE_PALETTE.md for instructions
cp backups/italian-faience-palette/tailwind.config.js tailwind.config.js
cp backups/italian-faience-palette/globals.css app/globals.css
cp -r backups/italian-faience-palette/components/* components/
```

## 🎯 Design Principles

1. **Warm & Mediterranean** - Evoke Italian coastal cafés
2. **Clean & Modern** - Not cluttered, generous spacing
3. **Soft Shadows** - Sunlight feel, not harsh drops
4. **Rounded Corners** - 18-24px for warmth
5. **Breathable** - Large line-heights (1.7 for body, 1.3 for headings)
6. **Restrained Palette** - Most of screen is warm-white + cafe-bone
7. **Accents are Accents** - cafe-caramel, cafe-blue, cafe-olive used sparingly

## 📅 Implementation Date
Applied: 2025-11-19

## 🔗 Quick Reference

| Element | Color | Hex |
|---------|-------|-----|
| Body BG | warm-white | #FAF7F2 |
| Section Alt | cafe-bone | #E7DCCB |
| Text | dark-coffee | #3B241A |
| CTA Button | cafe-caramel | #CE9D3F |
| Links | cafe-blue | #1E4477 |
| Footer | dark-coffee | #3B241A |
| Muted Text | cafe-olive | #6E6A48 |

---

*"Italian café by the Mediterranean: warm, cozy, premium, clean and modern."*
