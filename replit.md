# Overview

This is a full-stack web application built with React and Express.js that appears to be an image viewer application. The project demonstrates a modern web development stack with TypeScript, featuring a professional image gallery interface with slideshow capabilities, zoom functionality, and detailed image metadata display. The application is structured as a monorepo with shared types and schemas between the frontend and backend.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, composable components
- **Styling**: Tailwind CSS with CSS variables for theming support (light/dark mode)
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth transitions and animations

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Development**: Hot reload with tsx for development builds
- **Production**: esbuild for optimized production builds

## Data Storage
- **Database**: PostgreSQL (configured via Neon serverless)
- **ORM**: Drizzle ORM with type-safe queries and migrations
- **Schema**: Shared schema definitions in TypeScript with Zod validation
- **Migrations**: Drizzle Kit for database schema management

## Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL storage
- **User Schema**: Basic user model with username/password authentication
- **Memory Storage**: Fallback in-memory storage implementation for development

## Project Structure
- **Monorepo Design**: Client, server, and shared code in separate directories
- **Shared Types**: Common TypeScript interfaces and Zod schemas in `/shared`
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, @assets/)
- **Environment Configuration**: Separate development and production configurations

## External Dependencies

- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Radix UI primitives for accessibility
- **Styling**: Tailwind CSS framework
- **Build Tools**: Vite for frontend, esbuild for backend
- **Development**: Replit-specific plugins for development environment
- **Image Sources**: Unsplash API for sample images
- **Form Handling**: React Hook Form with Zod resolvers
- **Icons**: Lucide React icon library
- **Animations**: Framer Motion library
- **Utilities**: date-fns for date formatting, clsx for conditional classes