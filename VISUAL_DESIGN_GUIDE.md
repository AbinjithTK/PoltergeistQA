# 🎨 Visual Design Guide - Poltergeist QA

## Design System

### Background
- **Animated Gradient Dots**: Hexagonal pattern with color-cycling gradients
- **Pure Black Base**: `#000000` for maximum contrast
- **Fixed Positioning**: Background stays in place while content scrolls

### Color Palette
```css
--ghost-green: #00ff41 (Primary accent)
--background: #000000 (Pure black)
--foreground: #ffffff (White text)
```

### Glass Morphism Effects

#### Primary Containers
```css
backdrop-blur-2xl
bg-black/80
border-2 border-white/20
rounded-3xl
shadow-[0_8px_32px_rgba(0,0,0,0.6)]
```

#### Secondary Elements
```css
backdrop-blur-2xl
bg-black/60
border-2 border-white/20
rounded-xl
```

#### Header/Footer
```css
backdrop-blur-xl
bg-black/70
border-white/20
```

### Spacing System

#### Layout
- **Header**: `px-6 py-5`
- **Main Content**: `px-6 py-12` with `min-h-[calc(100vh-200px)]`
- **Footer**: `px-6 py-5` with `mt-16`

#### Components
- **Scanner Container**: `max-w-2xl mx-auto px-4`
- **Title Section**: `mb-12 mt-8`
- **Form Spacing**: `space-y-6`
- **Input Fields**: `px-6 py-4`
- **Buttons**: `py-4 px-8`

#### Report Card
- **Container**: `max-w-4xl mx-auto px-4`
- **Card Padding**: `p-8`
- **Section Spacing**: `mb-8`
- **Log Items**: `space-y-3` with `p-4`

### Typography

#### Headings
- **H1 (Header)**: `text-2xl font-bold`
- **H2 (Main Title)**: `text-4xl font-bold`
- **H3 (Section)**: `text-2xl font-semibold`

#### Body Text
- **Input**: `text-lg`
- **Button**: `text-lg font-bold`
- **Log Items**: `text-base`
- **Footer**: `text-sm`

### Interactive States

#### Input Focus
```css
focus:border-ghost-green/70
focus:bg-black/90
focus:shadow-[0_0_30px_rgba(0,255,65,0.3)]
```

#### Button Hover
```css
hover:bg-ghost-green
hover:shadow-[0_12px_48px_rgba(0,255,65,0.6)]
```

#### Button Pulse Animation
```javascript
animate={{
  boxShadow: [
    '0 8px 32px rgba(0, 255, 65, 0.4)',
    '0 8px 48px rgba(0, 255, 65, 0.6)',
    '0 8px 32px rgba(0, 255, 65, 0.4)',
  ],
}}
```

### Gradient Dots Configuration

```tsx
<GradientDots
  duration={25}           // Animation cycle speed
  colorCycleDuration={6}  // Color rotation speed
  backgroundColor="#000000"
  dotSize={4}            // Dot diameter
  spacing={20}           // Space between dots
  className="fixed opacity-100"
/>
```

### Border Hierarchy
- **Primary Elements**: `border-2` (thicker, more prominent)
- **Secondary Elements**: `border` (standard)
- **Opacity Levels**: 
  - High contrast: `border-white/30`
  - Medium: `border-white/20`
  - Subtle: `border-white/10`

### Shadow System

#### Glow Effects
- **Ghost Green Glow**: `drop-shadow-[0_0_10px_rgba(0,255,65,0.5)]`
- **Text Glow**: `drop-shadow-[0_0_15px_rgba(0,255,65,0.4)]`

#### Box Shadows
- **Elevated**: `shadow-[0_8px_32px_rgba(0,0,0,0.6)]`
- **Button**: `shadow-[0_8px_32px_rgba(0,255,65,0.4)]`
- **Inset**: `shadow-[inset_0_2px_4px_rgba(255,255,255,0.1)]`

### Z-Index Layers
```
Background (GradientDots): fixed, z-0
Main Content: relative, z-10
Header/Footer: relative, z-20
```

### Responsive Behavior
- Container max-widths: `max-w-2xl` (Scanner), `max-w-4xl` (Report)
- Horizontal padding: `px-4` to `px-6` for breathing room
- Vertical spacing scales with content

### Animation Principles
1. **Smooth Transitions**: `transition-all duration-300`
2. **Easing**: `ease-in-out` for natural feel
3. **Infinite Loops**: Background and button pulses
4. **Staggered Reveals**: Report items with `delay: index * 0.1`

### Accessibility
- High contrast ratios (white on black)
- Clear focus states with green glow
- Readable font sizes (base 16px+)
- Sufficient padding for touch targets (py-4)
