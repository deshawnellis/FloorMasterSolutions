# FloorVision - Wood Flooring Visualizer

## Overview

FloorVision is a web application that helps homeowners and contractors visualize how different wood floors will look in a room. Users can upload a photo of their room, and the app uses AI-powered floor detection to identify floor areas, then applies realistic wood flooring textures in real-time. The application supports both casual visualization mode and a contractor mode with project management features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: Zustand for global app state (`client/src/lib/project-store.ts`)
- **Data Fetching**: TanStack React Query for server state management
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Design**: RESTful endpoints under `/api/` prefix
- **AI Integration**: OpenAI Vision API for floor detection (optional - falls back to default mask)

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts`
- **In-Memory Fallback**: `MemStorage` class in `server/storage.ts` for development without database
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions

### Key Design Decisions

1. **Procedural Wood Textures**: Rather than storing image assets, the app generates wood grain patterns using CSS gradients. This eliminates external dependencies and allows dynamic customization of plank width, direction, and finish type.

2. **Shared Types**: The `shared/` directory contains schema definitions used by both frontend and backend, ensuring type safety across the stack.

3. **Two Operating Modes**:
   - Visualizer Mode: Quick upload and preview for casual users
   - Contractor Mode: Full project management with rooms, customer details, and cost calculations

4. **AI Floor Detection with Fallback**: The system attempts to use OpenAI Vision API for intelligent floor boundary detection, but gracefully degrades to a default floor mask when the API key is unavailable.

5. **Manual Mask Refinement**: Users can manually adjust the detected floor mask using brush and eraser tools on a canvas overlay.

## External Dependencies

### AI Services
- **OpenAI API**: GPT-5 model with Vision capabilities for analyzing room photos and detecting floor boundaries. Requires `OPENAI_API_KEY` environment variable.

### Database
- **PostgreSQL**: Primary data store. Requires `DATABASE_URL` environment variable. Drizzle ORM handles schema management with `drizzle-kit push` for migrations.

### Frontend Libraries
- **Radix UI**: Headless UI primitives for accessible components
- **Embla Carousel**: For texture browsing carousel
- **React Hook Form + Zod**: Form handling with schema validation
- **Lucide React**: Icon library

### Build & Development
- **Vite**: Frontend bundler with HMR
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development