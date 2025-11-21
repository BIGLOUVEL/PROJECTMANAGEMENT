# 🔄 Restore Italian Faience Palette

## Current State (Before Mediterranean Reskin)

### Color Palette
- **Dusk Blue**: #2F4A6D
- **Harvest Gold**: #D89A2B
- **Terracotta**: #C36A43
- **Bone**: #E6D9C8
- **Olive Bark**: #655026

### Backup Location
All files backed up to: `backups/italian-faience-palette/`

## How to Restore

### Quick Restore
```bash
# Restore Tailwind config
cp backups/italian-faience-palette/tailwind.config.js tailwind.config.js

# Restore global styles
cp backups/italian-faience-palette/globals.css app/globals.css

# Restore all components
cp -r backups/italian-faience-palette/components/* components/
```

### Files Backed Up
- ✅ tailwind.config.js
- ✅ app/globals.css
- ✅ All component files in /components/

Date: 2025-11-19
Previous palette: Italian Faience (Dusk Blue / Harvest Gold)
