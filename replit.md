# Overview

This is a TikTok video downloader web application that allows users to download TikTok videos without watermarks. The application features a modern, responsive design with bilingual support (English and Arabic) and provides a fast, secure way to process TikTok video URLs and retrieve downloadable content. The app uses a full-stack architecture with React frontend and Express backend, leveraging third-party APIs for video processing.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Components**: Shadcn/UI component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Internationalization**: Custom context-based i18n system supporting English and Arabic (RTL)
- **Theme System**: Dark/light mode support with system preference detection

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Development Server**: Vite integration for hot module replacement in development
- **API Design**: RESTful endpoints with centralized error handling and request logging
- **Validation**: Zod schemas for request/response validation and type safety
- **Caching**: In-memory caching system for processed video data with TTL expiration

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM configured (schema defined but not actively used in current implementation)
- **Connection**: Neon Database serverless PostgreSQL provider
- **Caching**: Custom in-memory storage class with automatic cache cleanup
- **Sessions**: PostgreSQL session store ready for user session management

## Authentication and Authorization
- **Current State**: No authentication implemented (public access)
- **Prepared Infrastructure**: Session management with connect-pg-simple for future user features
- **Security**: CORS and basic Express security middleware

## External Service Integrations
- **Video Processing**: RapidAPI TikTok Scraper service for extracting video metadata and download URLs
- **API Management**: Centralized API client with error handling and response parsing
- **CDN/Assets**: Google Fonts integration for multilingual typography (Inter + Noto Sans Arabic)

## Key Design Decisions

### Monorepo Structure
- **Problem**: Managing shared types and schemas between frontend and backend
- **Solution**: Shared directory with common TypeScript definitions and Zod schemas
- **Benefits**: Type safety across the stack, single source of truth for data models

### Bilingual Support
- **Problem**: Supporting both English and Arabic users with proper RTL layout
- **Solution**: Context-based i18n system with RTL detection and font switching
- **Benefits**: Seamless language switching, proper Arabic text rendering, cultural accessibility

### Caching Strategy
- **Problem**: Reducing API calls to external video processing service
- **Solution**: In-memory cache with automatic expiration and cleanup
- **Benefits**: Improved response times, reduced external API costs, better user experience

### Component Architecture
- **Problem**: Maintaining consistent UI across the application
- **Solution**: Shadcn/UI component system with Radix UI primitives
- **Benefits**: Accessibility compliance, consistent design system, reduced development time

### Development Experience
- **Problem**: Fast development iteration and debugging
- **Solution**: Vite with HMR, TypeScript strict mode, and comprehensive error handling
- **Benefits**: Rapid feedback loop, type safety, better debugging experience