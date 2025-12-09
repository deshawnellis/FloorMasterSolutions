# Wood Flooring Visualizer - Design Guidelines

## Design Approach

**Selected System:** Material Design with custom visualization components  
**Rationale:** This is a professional utility tool requiring clarity, efficiency, and trust. Material Design provides the clean, modern foundation while allowing custom components for the unique visualization features.

**Key Principles:**
- Clarity over decoration - every element serves the visualization workflow
- Large, unobstructed preview area as the hero element
- Professional aesthetic that inspires confidence in contractors and homeowners
- Efficient controls that don't distract from the main preview

---

## Typography

**Font System:** Inter (via Google Fonts CDN)

**Hierarchy:**
- H1 (App title/page headers): text-2xl font-semibold
- H2 (Section headers): text-xl font-semibold
- H3 (Panel titles): text-lg font-medium
- Body (Controls, labels): text-base font-normal
- Small (Hints, metadata): text-sm font-normal
- Buttons: text-sm font-medium uppercase tracking-wide

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Tight spacing: p-2, gap-2 (within components)
- Standard spacing: p-4, gap-4 (between related elements)
- Section spacing: p-6, gap-6 (panel padding)
- Major spacing: p-8, gap-8 (between major sections)

**Container Strategy:**
- Full viewport height application (h-screen)
- No max-width constraints - use available space
- Sidebar/panel width: w-80 (320px)
- Preview area: flex-1 (takes remaining space)

---

## Component Library

### Core Layout Components

**1. Application Shell**
- Top navigation bar: h-16, fixed header with app title and mode toggle
- Main workspace: flex layout with sidebar + preview area
- Left sidebar: w-80, overflow-y-auto for controls
- Center preview: flex-1, contains the visualization canvas

**2. Image Upload Zone**
- Large dropzone when no image: min-h-96, dashed border
- Icons: upload cloud icon (96px)
- Accepts: JPG/PNG, max 10MB
- Secondary button for camera capture (mobile)

**3. Preview Canvas**
- Background: subtle grid pattern to indicate transparent areas
- Image container: max-w-full, max-h-full, object-contain
- Zoom controls: bottom-right floating buttons (+/-, reset)
- Loading state: centered spinner overlay

**4. Texture Carousel**
- Fixed bottom position: h-32
- Horizontal scroll: overflow-x-auto, snap-x snap-mandatory
- Texture cards: w-24 h-24, rounded-lg, border-2 when selected
- Categories as tabs above carousel

**5. Control Panels (Sidebar)**
- Accordion sections for each control group
- Plank width: Range slider with numeric display
- Direction: Toggle buttons (0°, 90°)
- Finish type: Radio button group with visual indicators
- Apply button: Primary CTA, w-full

**6. Before/After Slider**
- Vertical divider: draggable handle with icon
- Smooth transition: Uses CSS clip-path
- Labels: "Before" | "After" at top corners

**7. Contractor Mode Panels**
- Project list: Card-based grid, 2 columns on desktop
- Room cards: Thumbnail + title + sqft + edit/delete icons
- New project modal: Overlay with form fields
- PDF preview: Side panel with A4 aspect ratio preview

### Interactive Elements

**Buttons:**
- Primary: Solid background, rounded-lg, px-6 py-3
- Secondary: Outlined, same dimensions
- Icon buttons: Square, p-2, rounded-full
- Floating action: Fixed position, rounded-full, shadow-lg

**Form Controls:**
- Text inputs: border, rounded-md, px-4 py-2
- Range sliders: Custom thumb styling with value tooltip
- File input: Hidden, triggered by custom dropzone
- Toggle switches: Material Design style

**Cards:**
- Standard: rounded-xl, shadow-md, p-6
- Interactive: hover:shadow-lg, cursor-pointer
- Selected state: border-2 with accent color

### Data Display

**Floor Texture Grid:**
- Grid layout: grid-cols-3 gap-4 (mobile: grid-cols-2)
- Each texture: Thumbnail + name + category badge
- Hover effect: Scale up slightly (scale-105)

**Project Statistics:**
- Metric cards: Centered text, large number, small label
- Layout: flex with gap-4
- Icons: Small accent icons next to metrics

### Navigation

**Top Nav:**
- Left: App logo/title
- Center: Mode switcher (Visualizer | Contractor)
- Right: User menu, settings icon

**Sidebar Nav:**
- Collapsible sections with chevron icons
- Active section: Highlighted background
- Sticky headers when scrolling

### Overlays & Modals

**Modal Structure:**
- Centered: max-w-2xl, rounded-xl
- Backdrop: Blurred background
- Header: Title + close button
- Footer: Cancel + Action buttons, right-aligned

**Tooltips:**
- Small: px-3 py-1, rounded-md
- Appears on hover for tool icons
- Arrow pointing to parent element

---

## Images

**Hero Section:** No traditional hero - this is a tool interface  
**In-Use Images:**
- Texture thumbnails: 200x200px wood grain samples (15+ varieties)
- Room preview: User-uploaded photos (variable dimensions)
- Tutorial overlays: Step-by-step visual guides if needed
- Empty state illustrations: Simple line art for "upload image" prompt

**Image Treatment:**
- Sharp, clear texture samples showing wood grain detail
- Preview maintains original aspect ratio
- Thumbnails: object-cover with rounded corners

---

## Animations

**Minimal, Purposeful Only:**
- Texture selection: Quick fade-in on preview (200ms)
- Modal appearance: Fade + scale from 95% to 100% (150ms)
- Before/after slider: Smooth CSS transition
- NO scroll animations, parallax, or decorative motion

---

## Accessibility

- All interactive elements: Focusable with visible focus rings
- Slider controls: Keyboard accessible (arrow keys)
- Image upload: Both click and drag-drop support
- Screen reader labels for all icon-only buttons
- Color contrast: 4.5:1 minimum for all text
- Form validation: Inline error messages with aria-live