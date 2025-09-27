# Replit.md

## Overview

This is a Progressive Web Application (PWA) for attendance management built as a monorepo with TypeScript-first architecture. The system enables employees to check in/out with geofencing validation and camera capture, while providing administrators with comprehensive management tools including user management, geofence configuration, and attendance reporting.

The application features a mobile-first design with offline capabilities, real-time location validation, and role-based access control for both staff and admin users.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **UI System**: Shadcn/ui components with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design system based on Material Design principles
- **State Management**: Redux Toolkit with separate slices for auth, attendance, admin, and UI state
- **Routing**: React Router DOM with role-based route protection
- **PWA Features**: Service worker for offline functionality, manifest for app installation

### Backend Architecture
- **Runtime**: Node.js 20 with Express.js framework
- **Database**: Dual storage support - Drizzle ORM with PostgreSQL (Neon) for production, MongoDB with Mongoose for development
- **Authentication**: JWT-based authentication with bcrypt for password hashing
- **API Design**: RESTful API with Zod validation schemas
- **File Structure**: Modular architecture with separate concerns for routes, middleware, and services

### Data Models
- **Users**: Role-based (admin/staff) with profile management and avatar support
- **Attendance Records**: Check-in/out with geolocation, timestamps, and status tracking
- **Geofence Settings**: Configurable location boundaries with radius validation
- **Storage Interface**: Abstracted storage layer supporting both SQL and NoSQL backends

### Security & Validation
- **Input Validation**: Zod schemas for all API endpoints
- **Geofencing**: Haversine formula for distance calculations and location validation
- **File Uploads**: Cloudinary integration for secure image hosting
- **CORS**: Configured for cross-origin requests with appropriate headers

### Mobile & PWA Features
- **Responsive Design**: Mobile-first approach with bottom tab navigation
- **Camera Integration**: Device camera access for attendance photo capture
- **Geolocation**: Real-time location tracking with accuracy validation
- **Offline Support**: Service worker caching for core functionality
- **Theme System**: Light/dark/system theme with persistent preferences

## External Dependencies

### Database Services
- **Neon PostgreSQL**: Primary database with Drizzle ORM for type-safe queries
- **MongoDB**: Alternative database option with Mongoose ODM

### Cloud Services
- **Cloudinary**: Image storage and transformation for user avatars and attendance photos
- **Geolocation API**: Browser-native geolocation for attendance validation

### UI Libraries
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **Lucide React**: Icon library for consistent iconography
- **React Hook Form**: Form management with validation
- **Tailwind CSS**: Utility-first CSS framework

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast bundling for production builds
- **Replit Integration**: Development environment plugins and runtime error handling