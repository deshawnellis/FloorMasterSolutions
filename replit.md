# FloorVision - Wood Flooring Visualizer

## Overview
FloorVision is a **100% local** wood flooring visualizer app inspired by Floor Master Solutions. Upload a room photo, detect the floor using browser-based AI, and preview different flooring options in real-time.

**Key Feature: NO API KEYS REQUIRED** - All AI processing runs locally in your browser.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand
- **Backend**: Express.js with Replit Auth
- **Database**: PostgreSQL (for user sessions)
- **AI Processing**: Local browser-based algorithms (edge detection, color clustering)
- **PDF Generation**: jsPDF
- **Authentication**: Replit Auth (OpenID Connect)

## Key Features
1. **Image Upload**: Drag-and-drop or file picker for room photos (JPG/PNG up to 10MB)
2. **Camera Capture**: Mobile-friendly camera input for live photos
3. **Local AI Floor Detection**: Uses edge detection, color clustering, and region analysis
4. **Manual Mask Refinement**: Brush and eraser tools for precise floor selection
5. **3 Flooring Types**: Wood, Tile, and Carpet with card-based selection UI
6. **Wood Sub-Types** (inspired by Floor Master Solutions):
   - **Prefinished**: Factory-finished, ready to install
   - **Unfinished**: Customize with your own stain
   - **Engineered**: Stable plywood core construction
   - **LVP**: Luxury Vinyl Plank - waterproof and durable
7. **35+ Flooring Options**:
   - **Wood** (20 options): Oak, Maple, Walnut, Hickory across all sub-types
   - **Tile** (12 options): Ceramic, Porcelain, Marble, Slate, Terracotta
   - **Carpet** (9 options): Plush, Berber, Frieze, Pattern styles
8. **Educational Content**: Descriptions for each flooring type explaining benefits
9. **Interactive Controls**: 
   - Wood: Plank width (3-8"), direction, finish
   - Tile: Tile size (6-24"), finish
   - Carpet: Uniform pattern application
10. **Before/After Comparison**: Slider to compare original vs flooring applied
11. **Contractor Mode**: Save multiple projects and rooms
12. **PDF Proposals**: Generate professional flooring proposals

## Project Structure
```
client/
├── src/
│   ├── components/         # React components
│   │   ├── floor-canvas.tsx       # Main canvas with local AI detection
│   │   ├── texture-carousel.tsx   # Wood texture selector
│   │   ├── flooring-controls.tsx  # Plank width, direction, finish
│   │   ├── flooring-type-cards.tsx # Card-based type selection
│   │   ├── before-after-slider.tsx
│   │   ├── project-manager.tsx    # Contractor mode
│   │   └── wood-texture-preview.tsx
│   ├── hooks/
│   │   └── useAuth.ts            # Authentication hook
│   ├── lib/
│   │   ├── local-floor-detection.ts  # Local AI algorithms
│   │   ├── flooring-textures.ts      # All texture definitions
│   │   ├── authUtils.ts              # Auth utilities
│   │   └── project-store.ts          # Zustand state
│   └── pages/
│       ├── landing.tsx               # Public landing page
│       ├── home.tsx                  # Main selection page (Floor Master style)
│       ├── contractors.tsx           # Contractor matching page
│       ├── flow/
│       │   ├── select-features.tsx   # Texture & settings selection
│       │   ├── upload-photo.tsx      # Photo upload step
│       │   └── summary.tsx           # Selection summary before visualizer
│       └── visualizer.tsx            # Main visualizer
server/
├── routes.ts              # API endpoints with auth
├── replitAuth.ts          # Replit Auth setup
├── storage.ts             # Database storage
├── db.ts                  # Database connection
└── index.ts
shared/
└── schema.ts              # TypeScript types + DB schema
```

## User Flow
1. **Landing Page** - Public page with hero, features, login/join buttons
2. **Home (LET'S DESIGN)** - Select flooring type (Wood/Carpet/Tile)
   - Wood expands to show sub-types: Prefinished, Engineered, LVP, Unfinished
   - Each sub-type has detailed explanation modal with educational content
3. **Select Features** - Choose texture and customize settings
4. **Upload Photo** - Drag-and-drop or camera capture
5. **Summary** - Review all selections before visualization with edit options
6. **Visualizer** - AI floor detection and live preview
7. **Contractors** - Find and contact verified flooring contractors

## Local AI Floor Detection
The app uses browser-based algorithms for floor detection:
1. **Edge Detection**: Sobel operator for finding boundaries
2. **Color Clustering**: Groups similar colors to identify floor regions
3. **Horizon Detection**: Finds the perspective line in room photos
4. **Region Growing**: Identifies contiguous floor areas
5. **Convex Hull**: Generates smooth mask boundaries

All processing happens in your browser - no data is sent to external servers.

## Running the App
```bash
npm run dev
```
The app runs on port 5000.

## Design System
- **Primary Color**: Warm orange (HSL 28 85% 45%)
- **Font**: Inter
- **Dark Mode**: Supported (toggle in top-right corner)
- **Spacing**: Consistent 4px grid
- **Components**: shadcn/ui with custom styling

## User Preferences
- Clean, professional Material Design aesthetic
- Large preview area with bottom texture carousel
- Right sidebar for controls when image is loaded
- Left sidebar for projects in Contractor mode

## Recent Changes
- **December 10, 2025**: Added Summary and Contractors pages
  - Created Summary page showing all selections before visualization
  - Edit buttons allow modifying individual selections
  - Created Contractors page with verified contractor listings
  - Added "Find Contractors" button to visualizer header
  - Full mobile-responsive design with Sheet sidebar pattern
  - Complete guided flow: Home → Features → Upload → Summary → Visualizer → Contractors
- **December 10, 2025**: Converted from OpenAI API to 100% local processing
  - Removed all OpenAI dependencies
  - Implemented local floor detection using canvas-based algorithms
  - Added "Local AI" badge to indicate local processing
  - Added info banner explaining no API keys needed
