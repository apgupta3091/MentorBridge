# MentorBridge Style Guide

## Container Constraints

### `.container-constrained`

- **Max Width**: `calc(1600px - 4rem)` (1596px)
- **Padding**: Responsive padding (4px on mobile, 6px on sm, 8px on lg+)
- **Margin**: Auto-centered
- **Usage**: Main content containers that shouldn't expand beyond 1600px

### `.container-fluid`

- **Max Width**: None (full width)
- **Padding**: Responsive padding (4px on mobile, 6px on sm, 8px on lg+)
- **Margin**: Auto-centered
- **Usage**: Full-width containers with consistent padding

## Typography Scale

### Headings

- `.heading-1` - 5xl, bold, tight tracking
- `.heading-2` - 4xl, bold, tight tracking
- `.heading-3` - 3xl, semibold, tight tracking
- `.heading-4` - 2xl, semibold, tight tracking
- `.heading-5` - xl, semibold, tight tracking
- `.heading-6` - lg, semibold, tight tracking

### Body Text

- `.body-large` - lg, muted foreground
- `.body-medium` - base, muted foreground
- `.body-small` - sm, muted foreground
- `.caption` - xs, muted foreground

## Color Palette

### Primary Colors

- `primary-50` to `primary-900` - Blue scale
- `primary` - Default primary color
- `primary-foreground` - Text on primary background

### Status Colors

- **Success**: Green scale (50, 100, 500, 600)
- **Warning**: Yellow scale (50, 100, 500, 600)
- **Error**: Red scale (50, 100, 500, 600)

### Neutral Colors

- `background`, `foreground` - Base colors
- `card`, `card-foreground` - Card backgrounds
- `muted`, `muted-foreground` - Muted text
- `border`, `input` - Form elements

## Button Components

### Primary Actions

- `.btn-primary` - Blue background, white text, hover effects
- `.btn-success` - Green background, white text
- `.btn-warning` - Yellow background, white text
- `.btn-error` - Red background, white text

### Secondary Actions

- `.btn-secondary` - Border, background, hover effects
- `.btn-ghost` - Transparent, hover effects

## Card Components

### Structure

- `.card` - Base card with border, background, shadow
- `.card-header` - Header section with padding
- `.card-title` - Card title styling
- `.card-description` - Card description styling
- `.card-content` - Main content area
- `.card-footer` - Footer section

## Form Components

### Input Elements

- `.form-label` - Label styling
- `.form-input` - Text input styling
- `.form-textarea` - Textarea styling
- `.form-select` - Select dropdown styling

## Status Components

### Status Badges

- `.status-success` - Green badge
- `.status-warning` - Yellow badge
- `.status-error` - Red badge
- `.status-info` - Blue badge

## Usage Examples

### Container Usage

```html
<!-- Constrained container (max 1600px) -->
<div class="container-constrained">
  <h1 class="heading-1">Page Title</h1>
  <p class="body-large">Page description</p>
</div>

<!-- Fluid container (full width) -->
<div class="container-fluid">
  <div class="card">
    <div class="card-header">
      <h2 class="card-title">Card Title</h2>
    </div>
    <div class="card-content">
      <p class="body-medium">Card content</p>
    </div>
  </div>
</div>
```

### Button Usage

```html
<!-- Primary action -->
<button class="btn-primary">Save Changes</button>

<!-- Secondary action -->
<button class="btn-secondary">Cancel</button>

<!-- Status actions -->
<button class="btn-success">Approve</button>
<button class="btn-warning">Review</button>
<button class="btn-error">Delete</button>
```

### Form Usage

```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Create Profile</h3>
    <p class="card-description">Fill out your mentor profile</p>
  </div>
  <div class="card-content">
    <label class="form-label">Name</label>
    <input class="form-input" placeholder="Enter your name" />
  </div>
</div>
```

## CSS Custom Properties

All colors and spacing are defined as CSS custom properties in `:root`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --container-max-width: calc(1600px - 4rem);
  --spacing-md: 1rem;
  --text-lg: 1.125rem;
}
```

This allows for easy theming and consistent usage across the application.
