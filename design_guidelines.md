# Design Guidelines for Attendance Management PWA

## Design Approach
**Selected Approach:** Design System (Utility-Focused)
**System:** Material Design with custom adaptations
**Justification:** This is a productivity-focused application where efficiency, reliability, and learnability are paramount. The attendance management context requires clear visual feedback and consistent interaction patterns.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: 219 69% 34% (Professional blue)
- Dark Mode: 219 69% 45% (Lighter blue for contrast)

**Surface Colors:**
- Light backgrounds: 0 0% 98%
- Dark backgrounds: 220 13% 9%
- Card surfaces: Light mode 0 0% 100%, Dark mode 220 13% 13%

**Status Colors:**
- Success (Check-in): 142 71% 45%
- Warning (Pending): 38 92% 50%
- Error (Rejected): 0 84% 60%
- Info: 217 91% 60%

### B. Typography
**Font Family:** Inter (Google Fonts)
**Hierarchy:**
- Headers: 600 weight, scale from text-3xl to text-lg
- Body: 400 weight, text-base and text-sm
- Labels: 500 weight, text-sm
- Buttons: 500 weight

### C. Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, and 12
- Tight spacing: p-2, m-2 for compact elements
- Standard spacing: p-4, gap-4 for general layout
- Section spacing: p-6, mb-8 for page sections
- Large spacing: p-12 for major layout divisions

### D. Component Library

**Navigation:**
- Clean app bar with role-based navigation
- Bottom tab navigation for mobile (Employee: Home, History; Admin: Dashboard, Settings)
- Breadcrumbs for admin sections

**Core UI Elements:**
- Large, finger-friendly check-in/check-out buttons (minimum 48px height)
- Status cards with clear visual indicators
- Form inputs with floating labels
- Consistent button styles: primary (filled), secondary (outline), text

**Data Displays:**
- Attendance history as cards with timestamp, status, and location info
- Admin dashboard with metric cards and data tables
- Geofence visualization with map integration
- Status badges with appropriate colors

**Forms & Inputs:**
- Consistent form styling with proper validation states
- Toggle switches for settings
- Date/time pickers for admin filters
- Location permission prompts with clear explanations

**Overlays:**
- Toast notifications for actions (check-in success, offline mode, etc.)
- Modal dialogs for confirmations
- Loading states with skeleton screens
- Offline indicators

## PWA-Specific Design Considerations

**Mobile-First Approach:**
- Touch-friendly interface with adequate spacing
- Landscape and portrait orientations supported
- Safe area handling for notched devices

**Offline State Design:**
- Clear offline indicators in header
- Queue status display showing pending actions
- Distinct styling for cached vs. live data

**Installation Prompts:**
- Subtle install banner with clear value proposition
- Native-feeling interface once installed

## Visual Hierarchy & Interaction

**Primary Actions:**
- Check-in/check-out buttons prominently displayed
- High contrast and visual weight

**Secondary Actions:**
- History viewing, settings access
- Consistent but less prominent positioning

**Information Architecture:**
- Role-based interfaces (Employee vs. Admin)
- Clear navigation between different functional areas
- Consistent header structure across all views

## Accessibility & Performance

**Dark Mode Implementation:**
- Consistent dark theme across all components
- Proper contrast ratios maintained
- Form inputs and text fields styled for dark mode

**Visual Feedback:**
- Loading states for all async actions
- Success/error feedback for attendance actions
- Clear status indicators for geofence compliance

This design system prioritizes functionality and clarity while maintaining a professional appearance suitable for workplace productivity applications.