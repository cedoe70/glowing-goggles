# Overview

This is a full-stack cryptocurrency platform application built with React frontend and Express backend. The application provides a comprehensive dashboard for managing crypto portfolios, with features for viewing live market data, tracking holdings, managing transactions, and admin controls. It uses a modern tech stack with TypeScript, Tailwind CSS, shadcn/ui components, and PostgreSQL with Drizzle ORM for data management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for homepage, user dashboard, admin dashboard, and 404 handling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS styling
- **Styling**: Tailwind CSS with custom CSS variables for theming, including crypto-specific color schemes
- **Charts**: Recharts library for data visualization (portfolio charts, analytics)

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Basic session storage interface with in-memory implementation for development
- **API Structure**: RESTful API with `/api` prefix, middleware for request logging and error handling
- **Development**: Hot module replacement with Vite integration for seamless development experience

## Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect for database schema management
- **Schema**: User management schema with username/password authentication
- **Storage Interface**: Abstracted storage layer with CRUD operations (IStorage interface)
- **Mock Data**: Comprehensive mock data system for development with cryptocurrency, portfolio, and user data

## External Dependencies
- **Database**: Neon Database (PostgreSQL serverless) for production data storage
- **UI Framework**: Radix UI primitives for accessible component foundations
- **Form Handling**: React Hook Form with Hookform resolvers for form validation
- **Date Utilities**: date-fns for date manipulation and formatting
- **Development Tools**: ESBuild for server bundling, TSX for TypeScript execution
- **Replit Integration**: Custom Vite plugins for Replit development environment support

The application follows a monorepo structure with shared types and schemas between frontend and backend, enabling type safety across the full stack. The architecture supports both development and production environments with appropriate build configurations and database connection handling.