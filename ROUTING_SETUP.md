# Angular Routing Configuration Guide

## ✅ Setup Complete

All components are now properly linked with Angular routing. Here's what was configured:

## Routes Configuration

The following routes are now available in `app.routes.ts`:

```
/              → Redirects to /home
/home          → Home Component
/services      → Services Overview Component
/services/cloud           → Cloud Services Details
/services/cyber           → Cyber Security Details
/services/devops          → DevOps Details
/services/data-engineering → Data Engineering Details
/contact       → Contact Form Component
/careers       → Careers Component
```

## Navigation Links

### Navbar (`navbar.html`)
- **Home** - `routerLink="/home"`
- **Services Dropdown**:
  - Cloud Services → `routerLink="/services/cloud"`
  - Cyber Security → `routerLink="/services/cyber"`
  - Data Engineering → `routerLink="/services/data-engineering"`
  - DevOps → `routerLink="/services/devops"`
- **Careers** - `routerLink="/careers"`
- **Contacts** - `routerLink="/contact"`

### Footer (`footer.html`)
- **Quick Links**:
  - Home → `routerLink="/home"`
  - Services → `routerLink="/services"`
  - Careers → `routerLink="/careers"`
  - Contact → `routerLink="/contact"`
- **Services Links**:
  - Cloud Services → `routerLink="/services/cloud"`
  - Cyber Security → `routerLink="/services/cyber"`
  - Data Engineering → `routerLink="/services/data-engineering"`
  - DevOps → `routerLink="/services/devops"`

### Services Component (`services.html`)
Each service card button links to:
- Cloud → `routerLink="/services/cloud"`
- Cyber Security → `routerLink="/services/cyber"`
- Data Engineering → `routerLink="/services/data-engineering"`
- DevOps → `routerLink="/services/devops"`

## Component Imports

All necessary components are properly imported in `app.routes.ts`:

```typescript
import { ServicesComponent } from './Pages/services/services';
import { CloudComponent } from './Pages/services/cloud/cloud';
import { CyberComponent } from './Pages/services/cyber/cyber';
import { DevopsComponent } from './Pages/services/devops/devops';
import { DataEngineeringComponent } from './Pages/services/data-engineering/data-engineering';
import { ContactComponent } from './Pages/contact/contact';
import { CareersComponent } from './Pages/careers/careers';
```

## Updated Components

### `app.routes.ts`
✅ All 7 new routes added with component imports

### `navbar.html`
✅ All links converted to `routerLink` directives
✅ Logo now links to home

### `footer.html`
✅ All links converted to `routerLink` directives
✅ Service links point to correct routes

### `footer.ts`
✅ Added `RouterLink` to imports

### `services.html`
✅ Service card buttons now use `routerLink`

### `services.ts`
✅ Added `RouterLink` to component imports

## How to Use

### Click Navigation
Simply click any link in the navbar or footer, and Angular routing will handle navigation automatically.

### Programmatic Navigation
To navigate from a component method:

```typescript
import { Router } from '@angular/router';

constructor(private router: Router) {}

navigateToCloud() {
  this.router.navigate(['/services/cloud']);
}
```

### Check Current Route
```typescript
import { Router } from '@angular/router';

constructor(private router: Router) {}

getCurrentRoute(): string {
  return this.router.url;
}
```

## Testing the Routes

1. Start the application: `npm start`
2. Visit `http://localhost:4200` (or your configured port)
3. Click on different links to navigate between pages
4. All navbar and footer links should work smoothly
5. Service cards on the Services page should link correctly

## File Structure Summary

```
src/app/
├── app.routes.ts (✅ Updated with all routes)
├── navbar/
│   └── navbar.html (✅ Updated with routerLink)
├── footer/
│   ├── footer.ts (✅ Updated with RouterLink import)
│   └── footer.html (✅ Updated with routerLink)
└── Pages/
    ├── home/
    ├── services/
    │   ├── services.ts (✅ Updated with RouterLink)
    │   ├── services.html (✅ Updated with routerLink)
    │   ├── cloud/
    │   ├── cyber/
    │   ├── devops/
    │   └── data-engineering/
    ├── contact/
    └── careers/
```

## Notes

- All links use Angular's `routerLink` directive instead of `href`
- The routing is configured for standalone components
- Lazy loading can be added later if needed for performance optimization
- All components are properly typed with TypeScript
- RouterLink automatically handles active link styling when combined with `routerLinkActive`

## Optional: Active Link Styling

To highlight the current active link in the navbar, you can add:

```html
<a routerLink="/home" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
```

And add CSS for the `.active` class in `navbar.css`:

```css
.active {
  color: #004c99;
  border-bottom: 3px solid #004c99;
}
```
