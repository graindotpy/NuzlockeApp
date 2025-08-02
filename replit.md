# Overview

This is a comprehensive Nuzlocke Tracker application built as a full-stack web app to help Pokémon players track and manage their Nuzlocke challenge runs. The application features AI-powered team analysis, battle strategy recommendations, and comprehensive encounter tracking. It's designed to enhance the Nuzlocke experience with modern web technologies and intelligent assistance.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built with React 18 using TypeScript and Vite as the build tool. The UI leverages shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling. The application uses Wouter for lightweight client-side routing and TanStack React Query for server state management. Global state is managed through Zustand with persistence middleware for local storage.

## Backend Architecture
The server is an Express.js application written in TypeScript using ES modules. It follows a modular structure with separate route handlers, storage abstractions, and service layers. The application uses an in-memory storage implementation with a clear interface that can be extended to support database persistence. The server includes middleware for request logging and error handling.

## Database Design
The schema is defined using Drizzle ORM with PostgreSQL as the target database. Core entities include:
- Users for authentication
- Nuzlocke Runs for tracking individual challenge attempts
- Pokemon for storing caught creatures with stats and metadata
- Encounters for tracking location-based capture attempts
- Boss Battles for recording gym leader and significant battles

The schema supports complex relationships and includes JSON fields for flexible data storage like rules configuration and Pokemon stats.

## State Management
Client-side state is handled through a combination of:
- Zustand store for global application state (current run, team composition, UI preferences)
- React Query for server state caching and synchronization
- Local component state for form handling and temporary UI state

## AI Integration
The application integrates with OpenAI's API to provide:
- Team composition analysis and recommendations
- Battle strategy suggestions based on upcoming opponents
- Risk assessment for current team vulnerabilities
- Type effectiveness analysis and coverage optimization

## UI/UX Design
The interface follows a Pokemon-themed design system with:
- Custom color palette inspired by Pokemon branding
- Responsive layout supporting mobile and desktop experiences
- Dark mode support throughout the application
- Pixel-perfect Pokemon sprites and type-based color coding
- Accessible component design using Radix UI primitives

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database for data persistence
- **Drizzle ORM**: Type-safe database toolkit for schema definition and queries
- **Drizzle Kit**: CLI tools for database migrations and schema management

## AI Services
- **OpenAI API**: Powers team analysis, battle strategies, and intelligent recommendations
- **Custom Pokemon Data Service**: Integrates with PokeAPI for Pokemon information and sprites

## UI Components
- **Radix UI**: Comprehensive set of unstyled, accessible UI components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **TanStack React Query**: Server state management and caching
- **Wouter**: Lightweight routing library for React
- **Zustand**: Lightweight state management solution

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- Session-based authentication with secure cookie handling

## Type Safety
- **Zod**: Runtime type validation and schema parsing
- **drizzle-zod**: Integration between Drizzle ORM and Zod for type-safe database operations