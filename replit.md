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
7. **Tile Sub-Types** (7 categories):
   - **Porcelain**: Dense, durable, water-resistant
   - **Ceramic**: Lighter, affordable, versatile
   - **Natural Stone**: Marble, granite, travertine, slate
   - **Glass**: Modern, reflective for backsplashes
   - **Mosaic**: Small tiles for intricate patterns
   - **LVT**: Luxury Vinyl Tile - waterproof
   - **Cement**: Encaustic tiles with bold patterns
8. **Carpet Sub-Types** (by fiber - the most important choice):
   - **Nylon**: Most durable, great for high-traffic areas
   - **Polyester**: Very soft, affordable, perfect for bedrooms
   - **Olefin**: Stain-resistant, ideal for basements
   - **Wool**: Natural, luxurious, premium choice
   - **Triexta**: SmartStrand technology, stain-resistant, soft, durable
9. **90+ Flooring Options**:
   - **Wood** (20 options): Oak, Maple, Walnut, Hickory across all sub-types
   - **Tile** (50+ options): All tile sub-types with multiple colors/styles
   - **Carpet** (20+ options): All fiber types with various styles (plush, berber, frieze, pattern)
10. **Educational Content**: Descriptions for each flooring type explaining benefits
11. **Interactive Controls**: 
   - Wood: Plank width (3-8"), direction, finish
   - Tile: Tile size (6-24"), finish
   - Carpet: Uniform pattern application
12. **Before/After Comparison**: Slider to compare original vs flooring applied
13. **Contractor Mode**: Save multiple projects and rooms
14. **PDF Proposals**: Generate professional flooring proposals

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
│       ├── wood-species.tsx          # Public Wood Species Guide (16 species)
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
1. **Landing Page** - Public page with hero, features, login/join buttons, Wood Species Guide link
2. **Wood Species Guide** (/wood-species) - Public page with 16 wood species, photos, categories, and educational content
3. **Home (LET'S DESIGN)** - Select flooring type (Wood/Carpet/Tile)
   - Wood expands to show sub-types: Prefinished, Engineered, LVP, Unfinished
   - Tile expands to show sub-types: Porcelain, Ceramic, Natural Stone, Glass, Mosaic, LVT, Cement
   - Carpet expands to show fiber types: Nylon, Polyester, Olefin, Wool
   - Each sub-type has image thumbnails and "Learn More" dialog with educational content
3. **Select Features** - Choose texture and customize settings (filtered by selected sub-type)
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
- **December 11, 2025**: Added Wood Species carousel in Wood tab + Wood Species Guide page
  - **NEW: Wood species carousel in Wood tab** - Swipeable horizontal carousel showing all 16 wood species with photos directly in the Wood selection card
  - Click any species card to see full description and photo in a popup dialog
  - Created publicly accessible Wood Species Guide page (/wood-species)
  - 16 wood species with photos, categories, and detailed descriptions
  - Species categories: Hardwood, Softwood, Exotic, Sustainable, Patterned
  - Search and filter functionality for species
  - Added Triexta as 5th carpet fiber type (SmartStrand technology)
  - Updated landing page with Wood Species Guide button for guests
  - All flooring sub-types now have thumbnail images and Learn More dialogs
- **December 10, 2025**: Added comprehensive sub-type selection for all flooring types
  - Added 7 Tile Sub-Types with stock images and educational content
  - Added 5 Carpet Sub-Types (fiber types) with stock images and educational content
  - Expanded texture library to 90+ options across all sub-types
  - Each sub-type has "Learn More" dialog with detailed descriptions
  - Textures filter by selected sub-type on features page
  - Summary page displays selected sub-type for all flooring types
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
