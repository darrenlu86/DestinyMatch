# Overview

This is a Chinese traditional marriage compatibility analysis application called "阿民師看命理" (Master A-Min's Fortune Telling). The application uses the ancient Chinese BaZi (八字) fortune-telling system to analyze the compatibility between two people based on their birth data. Users input birth information for both male and female partners, and the system calculates their BaZi charts, analyzes five-element compatibility, generates a compatibility score, and provides AI-powered insights about their relationship potential.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development and hot module replacement
- **Styling**: Tailwind CSS with custom Chinese traditional color scheme and design system
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible interfaces
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Design Pattern**: Component-based architecture with reusable UI components and custom hooks

## Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for type safety across the entire stack
- **API Design**: RESTful API with `/api/marriage-analysis` endpoint for BaZi calculations
- **Data Validation**: Zod schemas for runtime type checking and API request validation
- **Services Layer**: Modular service architecture with BaZiCalculator for traditional Chinese astrology calculations and OpenAIService for AI-generated analysis
- **Storage**: In-memory storage implementation with interface for future database integration

## Data Storage Solutions
- **Current**: MemStorage class providing in-memory data persistence for development
- **Schema**: Drizzle ORM with PostgreSQL schema definition for users and marriage analysis records
- **Database**: Configured for Neon Database (PostgreSQL) with connection string support
- **Migration**: Drizzle Kit for database schema migrations and management

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User System**: Basic user registration and authentication schema defined but not fully implemented
- **Security**: Prepared for session-based authentication with secure cookie handling

## External Service Integrations
- **AI Analysis**: OpenAI GPT-4o integration for generating detailed marriage compatibility reports in traditional Chinese style
- **Database**: Neon Database (serverless PostgreSQL) for production data persistence
- **Development Tools**: Replit-specific integrations for development environment and error handling

## Core Features
- **BaZi Calculation Engine**: Traditional Chinese astrology calculations including:
  - Heavenly Stems and Earthly Branches computation
  - Five Elements (Wu Xing) strength analysis
  - Compatibility scoring based on elemental relationships
  - Time period (时辰) mapping and calendar system support
- **AI-Powered Analysis**: Generates comprehensive marriage compatibility reports combining traditional BaZi principles with modern relationship insights
- **Responsive Design**: Mobile-first approach with traditional Chinese aesthetic including custom fonts and cultural design elements
- **Form Validation**: Comprehensive input validation for birth data including date, time, location, and calendar type selection