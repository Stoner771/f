# AZRON Cheats - Gaming Cheat Store

## Overview

AZRON Cheats is a premium gaming cheat store application built as a modern e-commerce platform specifically for mobile and PC gaming cheats. The application features a dark-themed, gaming-focused UI with product showcases, YouTube video demonstrations, comprehensive subscription options, and price-specific QR code payment system. The platform emphasizes safety, reliability, and premium user experience with features like payment screenshot uploads, QR code downloads, and automated Discord order processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a modern React-based single-page application (SPA) architecture:

- **Framework**: React 18 with TypeScript for type safety and modern development experience
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible UI components
- **Styling**: Tailwind CSS with custom design tokens for a premium dark gaming theme
- **Build Tool**: Vite for fast development and optimized production builds

The frontend follows a component-based architecture with clear separation of concerns:
- Page components handle routing and top-level state
- Feature components manage specific functionality (checkout, products, etc.)
- UI components provide reusable interface elements
- Custom hooks encapsulate business logic and state management

### Backend Architecture
The backend implements a REST API architecture:

- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **File Handling**: Multer middleware for payment screenshot uploads
- **Data Storage**: In-memory storage with interfaces designed for easy database migration
- **Development**: Hot reload with Vite integration for seamless full-stack development

The server architecture includes:
- Route handlers for file uploads and order processing
- Middleware for request logging and error handling
- Storage abstraction layer for future database integration
- Integration with external services (Discord webhooks)

### Database Design
Currently uses in-memory storage with a well-defined schema ready for PostgreSQL migration:

- **ORM**: Drizzle ORM with PostgreSQL dialect configured
- **Schema**: Type-safe database schemas with Zod validation
- **Migration**: Ready for Drizzle Kit migrations to PostgreSQL
- **Connection**: Neon serverless database configuration prepared

The data model includes user management foundations and is designed to easily extend for product catalogs, orders, and payment tracking.

### Authentication & Security
Basic authentication infrastructure is in place:

- **User Model**: Username/password authentication system ready
- **Session Management**: Express session configuration with PostgreSQL session store
- **File Security**: Strict file type validation for image uploads
- **CORS**: Configured for secure cross-origin requests

### Integration Architecture
The application integrates with external services for enhanced functionality:

- **Discord Webhooks**: Automated order notifications with rich embed formatting
- **File Processing**: Base64 encoding for image handling and storage
- **Payment System**: 
  - Price-specific UPI QR codes for amounts ₹299-₹5999
  - QR code download functionality for customer convenience
  - Screenshot-based payment verification system
- **Subscription Management**: Standardized pricing tiers (7 days: ₹399, 15 days: ₹799, 31 days: varies by product)
- **YouTube Integration**: Product demonstration videos embedded in UI
- **Email Validation**: Client-side email format validation

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter), TanStack React Query
- **Build Tools**: Vite, TypeScript, ESBuild for production builds
- **Development**: Replit-specific plugins for runtime error handling and debugging

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Design System**: shadcn/ui component collection
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Fonts**: Google Fonts integration (Inter, Fira Code, DM Sans, Geist Mono)

### Backend Infrastructure
- **Web Framework**: Express.js with TypeScript support
- **File Handling**: Multer for multipart form data and file uploads
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development Tools**: tsx for TypeScript execution, nodemon-like functionality

### Database and ORM
- **Database**: Neon serverless PostgreSQL (configured but not yet connected)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Drizzle-Zod for schema validation
- **Migration**: Drizzle Kit for database schema migrations

### Utility Libraries
- **Validation**: Zod for runtime type checking and validation
- **Styling Utilities**: clsx and tailwind-merge for conditional styling
- **Date Handling**: date-fns for date manipulation and formatting
- **Command Interface**: cmdk for command palette functionality
- **Unique IDs**: nanoid for generating unique identifiers

### External Services
- **Discord Integration**: Discord webhook API for order notifications
- **Asset Management**: Local asset storage with Vite asset handling
- **Payment Processing**: Manual payment verification via screenshot uploads