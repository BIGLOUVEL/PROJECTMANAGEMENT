# Changement de Palette de Couleurs - Instructions de Retour en Arrière

## 🎨 Nouvelle Palette Italienne (Appliquée)

- **Bleu Faïence** (#1E347F) - `faience-blue` - Couleur primaire
- **Jaune Toscane** (#F9C434) - `toscane-yellow` - Couleur secondaire/accents
- **Bone** (#E6D9C8) - `bone` - Background principal
- **Olive Bark** (#655026) - `olive-bark` - Accent profond
- **Text Primary** (#1A1A1A) - `text-primary` - Texte principal
- **Text Secondary** (#4A4A4A) - `text-secondary` - Texte secondaire

## 📦 Fichiers de Sauvegarde

Les anciennes configurations ont été sauvegardées dans :
- `tailwind.config.backup.js`
- `app/globals.backup.css`

## 🔄 Comment Revenir en Arrière

Si tu n'aimes pas les nouvelles couleurs, voici comment revenir à l'ancienne palette :

### Option 1 : Restauration Simple
```bash
# Restaurer la configuration Tailwind
cp tailwind.config.backup.js tailwind.config.js

# Restaurer les styles globaux
cp app/globals.backup.css app/globals.css
```

### Option 2 : Restauration Manuelle
Les anciennes couleurs sont toujours disponibles dans `tailwind.config.js` :
- `terracotta` (#D4846A)
- `cream` (#F5F1E8)
- `deep-brown` (#4A3728)
- `nordic-blue` (#8BA5B0)

Tu peux modifier `app/globals.css` ligne 13 pour utiliser les anciennes couleurs :
```css
body {
  @apply bg-cream text-deep-brown font-sans;
}
```

## 📝 Composants Modifiés

Tous les composants suivants ont été mis à jour avec la nouvelle palette :
- Navbar.tsx
- HeroSection.tsx
- Footer.tsx
- ContactSection.tsx
- StorySection.tsx
- ExperienceSection.tsx
- RisksSection.tsx
- StakeholdersSection.tsx
- GallerySection.tsx
- SMARTGoalsSection.tsx

## 🛠️ Correspondance des Couleurs

| Ancienne Couleur | Nouvelle Couleur | Usage |
|------------------|------------------|-------|
| `terracotta` | `toscane-yellow` | Boutons, accents |
| `cream` | `bone` | Background |
| `deep-brown` | `faience-blue` / `olive-bark` | Texte principal / Backgrounds foncés |
| `nordic-blue` | `faience-blue` | Accents secondaires |

Date de modification : 2025-11-18
