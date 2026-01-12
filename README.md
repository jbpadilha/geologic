# Daily Oil Bulletin

## ImageOrganizer

### Prerequisites

1. NodeJS is required to build the UI assets.

   It can be installed from:
   - Nodejs.org [Downloads](https://nodejs.org/en).

   The latest LTS release is the minimum supported, the Current release is recommended.

### Local Setup (Development)

1. `npm install` — Downloads necessary modules into the project.
2. `npm run dev` — Starts a [Vite](https://vitejs.dev/) development server.
# geologic

# GeoLOGIC React Assessment

## Architectural Decisions

### 1. Feature-Based Structure
Moved away from a flat `components/` folder to a **Feature-Sliced** design (`src/features/`).
* **`gallery`**: Handles the display and data fetching of images.
* **`filters`**: Handles the UI and logic for refining results.
* **Why**: As the application grows (e.g., adding "Editing" or "Exporting" as mentioned in the overview), this prevents a monolithic components folder and keeps domain logic encapsulated.

### 2. TypeScript Migration
Ported the codebase from JavaScript (`.jsx`) to **TypeScript**.
* Defined strict interfaces (`Image`, `Tag`, `FilterState`) in `src/types`.
* **Why**: Provides compile-time safety, especially when mapping the relationship between `Images` (which contain tag IDs) and `Tags` (which contain names).

### 3. Service Layer Pattern
Extracted data fetching from `useEffect` into `src/features/gallery/api/imagesService.ts`.
* Handles the API calls (simulated).
* Performs the "Join" operation between Images and Tags before the data reaches the UI.
* Uses a `safeConversion` utility to sanitize input data.

## Key Improvements & Refactoring

### Performance & State Management
* **Custom Hooks**: Created `useImagesData` (fetching) and `useImageFilters` (filtering logic). This separates **UI** (View) from **Business Logic** (Model).
* **Debouncing**: Implemented a `useDebounce` hook for the numeric filter inputs (Dimensions/File Size).
    * *Previous behavior:* Filter logic ran on every keystroke, causing potential lag.
    * *Current behavior:* Updates are batched and processed 400ms after the user stops typing.
* **Memoization**: Used `useMemo` for the filtering algorithm to prevent recalculating the list unless dependencies change.

### Accessibility (a11y) & Best Practices
* **Image Rendering**: Replaced the original `<div>` with `background-image` with a semantic `<img>` tag.
    * Enables native `loading="lazy"`.
    * Improves screen reader support via `alt` tags.
    * Allows right-click actions (save image, open in new tab).
* **Static Assets**: Moved JSON data and images to the `public/` directory. This ensures reliable serving of static assets in a Vite environment without bundling overhead.

### UX Enhancements
* **Additive Filtering**: Implemented logic where `tags`, `size`, and `dimensions` work together (AND logic).
* **Loading States**: Added a Bootstrap spinner instead of a blank screen during data load.
* **Empty States**: Added user feedback when filters result in zero matches.
* **Tag UI**: Updated tags to use a "Chip" style (`rounded-pill`) for better visual hierarchy within the cards.

## Code Structure

```text
src/
├── features/
│   ├── filters/       # Filtering UI & Logic
│   └── gallery/       # Image Grid, Cards & Data Service
├── hooks/             # Shared hooks (useDebounce)
├── types/             # Shared TypeScript definitions
└── utils/             # Helpers (safeConversion)
