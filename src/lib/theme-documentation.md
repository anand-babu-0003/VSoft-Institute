# Royal Blue Theme Documentation

## Overview
The VSoft Institute website uses a comprehensive royal blue theme that provides a professional, modern, and cohesive visual experience across all components and pages.

## Color Palette

### Primary Royal Blue Colors
- **Royal 50**: `#eff6ff` - Very light blue (backgrounds, subtle highlights)
- **Royal 100**: `#dbeafe` - Light blue (light backgrounds, borders)
- **Royal 200**: `#bfdbfe` - Lighter blue (borders, dividers)
- **Royal 300**: `#93c5fd` - Light blue (icons, secondary elements)
- **Royal 400**: `#60a5fa` - Medium light blue (text, accents)
- **Royal 500**: `#3b82f6` - Medium royal blue (primary actions)
- **Royal 600**: `#2563eb` - **Primary Royal Blue** (main brand color)
- **Royal 700**: `#1d4ed8` - Dark royal blue (hover states)
- **Royal 800**: `#1e40af` - Darker royal blue (active states)
- **Royal 900**: `#1e3a8a` - Very dark royal blue (text, headers)
- **Royal 950**: `#172554` - Darkest royal blue (dark mode text)

### Semantic Colors
- **Primary**: `#2563eb` (royal-600)
- **Primary Hover**: `#1d4ed8` (royal-700)
- **Primary Light**: `#3b82f6` (royal-500)
- **Primary Dark**: `#1e40af` (royal-800)
- **Secondary**: `#f8fafc` (light gray)
- **Accent**: `#2563eb` (royal-600)
- **Background**: `#ffffff` (white)
- **Foreground**: `#0f172a` (dark blue-gray)

## Usage Guidelines

### Text Colors
```css
.text-royal-primary    /* #2563eb - Primary text */
.text-royal-secondary  /* #3b82f6 - Secondary text */
.text-royal-muted      /* #60a5fa - Muted text */
.text-royal-light      /* #93c5fd - Light text */
.text-royal-dark       /* #1e40af - Dark text */
```

### Background Colors
```css
.bg-royal-primary      /* #2563eb - Primary background */
.bg-royal-secondary    /* #3b82f6 - Secondary background */
.bg-royal-light        /* #eff6ff - Light background */
.bg-royal-dark         /* #1e3a8a - Dark background */
```

### Border Colors
```css
.border-royal-primary  /* #2563eb - Primary borders */
.border-royal-secondary /* #3b82f6 - Secondary borders */
.border-royal-light    /* #bfdbfe - Light borders */
```

### Gradients
```css
.bg-royal-gradient-primary    /* Primary gradient */
.bg-royal-gradient-secondary  /* Secondary gradient */
.bg-royal-gradient-hero       /* Hero section gradient */
.bg-gradient-royal            /* Standard royal gradient */
.bg-gradient-royal-light      /* Light royal gradient */
.bg-gradient-royal-dark       /* Dark royal gradient */
```

### Shadows
```css
.shadow-royal         /* Royal blue shadow */
.shadow-royal-lg      /* Large royal blue shadow */
```

### Hover States
```css
.hover:bg-royal-primary:hover    /* Hover background */
.hover:text-royal-primary:hover  /* Hover text color */
.hover:border-royal-primary:hover /* Hover border color */
```

### Focus States
```css
.focus:ring-royal:focus    /* Focus ring color */
.focus:border-royal:focus  /* Focus border color */
```

## Component Examples

### Buttons
```jsx
// Primary Button
<Button className="bg-royal-600 hover:bg-royal-700 text-white">
  Primary Action
</Button>

// Secondary Button
<Button variant="outline" className="border-royal-600 text-royal-600 hover:bg-royal-50">
  Secondary Action
</Button>
```

### Cards
```jsx
<Card className="border-royal-200 shadow-royal">
  <CardContent className="p-6">
    <h3 className="text-royal-900 font-bold">Card Title</h3>
    <p className="text-royal-600">Card content</p>
  </CardContent>
</Card>
```

### Hero Sections
```jsx
<section className="bg-gradient-royal-hero text-white">
  <div className="container mx-auto px-4 py-24">
    <h1 className="text-4xl font-bold">Hero Title</h1>
    <p className="text-royal-100">Hero description</p>
  </div>
</section>
```

### Forms
```jsx
<Input 
  className="border-royal-200 focus:border-royal-500 focus:ring-royal"
  placeholder="Enter text"
/>
```

## Theme Integration

### CSS Variables
The theme uses CSS custom properties for consistent color management:

```css
:root {
  --royal-primary: #2563eb;
  --royal-primary-hover: #1d4ed8;
  --royal-gradient-primary: linear-gradient(135deg, #2563eb, #1e40af);
}
```

### Tailwind Configuration
The theme is integrated into Tailwind CSS through the `tailwind.config.ts` file:

```typescript
colors: {
  royal: {
    50: '#eff6ff',
    100: '#dbeafe',
    // ... etc
  }
}
```

### Component Theme
The `RoyalBlueTheme` component automatically applies the theme to the document:

```jsx
import { RoyalBlueTheme } from '@/components/theme/RoyalBlueTheme';

// In your layout
<RoyalBlueTheme />
```

## Best Practices

1. **Consistency**: Always use the predefined royal blue colors instead of custom hex values
2. **Accessibility**: Ensure sufficient contrast ratios between text and background colors
3. **Hover States**: Always provide hover states for interactive elements
4. **Focus States**: Include focus states for accessibility compliance
5. **Gradients**: Use gradients sparingly and consistently across similar elements
6. **Shadows**: Apply royal blue shadows to maintain visual consistency

## Dark Mode Support

The theme includes dark mode variants for all colors:

```css
.dark {
  --royal-primary: #2563eb;
  --royal-background: #0f172a;
  --royal-foreground: #f8fafc;
}
```

## Animation and Effects

### Royal Blue Pulse Animation
```css
.animate-royal-pulse {
  animation: royalPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

### Transitions
```css
.transition-royal {
  transition: all 0.3s ease-in-out;
}
```

## Implementation Checklist

- [ ] All primary actions use `royal-600` (#2563eb)
- [ ] Hover states use `royal-700` (#1d4ed8)
- [ ] Text colors follow the hierarchy (royal-900, royal-600, royal-400)
- [ ] Backgrounds use appropriate royal blue shades
- [ ] Borders use royal blue variants
- [ ] Gradients are applied consistently
- [ ] Shadows use royal blue tints
- [ ] Focus states are properly implemented
- [ ] Dark mode variants are available
- [ ] Accessibility standards are met

## Resources

- [Tailwind CSS Colors](https://tailwindcss.com/docs/customizing-colors)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
