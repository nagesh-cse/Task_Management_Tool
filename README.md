# TaskFlow — Task Management Dashboard

A modern, responsive Task Management Dashboard built with React, TypeScript, Tailwind CSS v4, and Vite. Features full CRUD operations, real-time filtering, drag-and-drop reordering, dark mode, and persistent local storage.

---

## Vercel Link 
https://task-management-tool-ten.vercel.app/

## Screenshots

### Light Mode
![Light Mode](./screenshots/light-mode.png)

### Dark Mode
![Dark Mode](./screenshots/dark-mode.png)

### Mobile View
![Mobile View](./screenshots/mobile-view.png)

### Tab View
![Tab View](./screenshots/tab-view.png)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI library |
| TypeScript | 6.x | Type safety |
| Vite | 8.x | Build tool & dev server |
| Tailwind CSS | 4.x | Utility-first styling |
| Lucide React | 1.x | Icon library |
| Vitest | 4.x | Unit testing framework |
| React Testing Library | 16.x | Component testing utilities |

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Licious

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run all unit tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |

---

## Features

### Core Implementations
- **Add Tasks** — Create tasks with title, description, priority (Low/Medium/High), and due date
- **Edit Tasks** — Modify any task field via a modal editor
- **Delete Tasks** — Remove tasks with a confirmation dialog
- **Mark Complete/Pending** — Toggle task status with a single click
- **Filter & Search** — Filter by status and priority; search by title or description
- **Responsive Design** — Fully responsive across mobile, tablet, and desktop

### Bonus Implementations
- **Card / List View Toggle** — Switch between grid card view and compact list view
- **Dark / Light Mode** — Class-based dark mode with persistent preference
- **Drag & Drop** — Reorder tasks via native HTML5 drag-and-drop API
- **Animations** — Smooth transitions with CSS animations (fadeIn, slideUp, slideDown)
- **TypeScript** — Fully typed with strict type checking
- **Unit Tests** — 37 tests across 6 test files using Vitest + React Testing Library

---

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # App header with logo and dark mode toggle
│   ├── TaskStats.tsx        # Statistics cards (Total, Pending, Done, Progress ring)
│   ├── TaskForm2.tsx        # Collapsible task creation form
│   ├── SearchFilter.tsx     # Search bar with status & priority filters
│   ├── TaskCard.tsx         # Task display in card and list layouts
│   ├── EditTaskModal.tsx    # Modal for editing existing tasks
│   └── ConfirmModal.tsx     # Confirmation dialog for task deletion
├── hooks/
│   └── useLocalStorage.ts   # Generic hook for persistent state
├── types/
│   └── Task.ts              # TypeScript interfaces and type definitions
├── test/
│   ├── setup.ts             # Test setup (jest-dom matchers)
│   ├── Header.test.tsx      # 5 tests
│   ├── TaskStats.test.tsx   # 5 tests
│   ├── TaskForm.test.tsx    # 6 tests
│   ├── SearchFilter.test.tsx# 6 tests
│   ├── TaskCard.test.tsx    # 9 tests
│   └── ConfirmModal.test.tsx# 6 tests
├── App.tsx                  # Main application with state management
├── App.css                  # Additional styles
├── index.css                # Global styles, animations, custom variants
└── main.tsx                 # Entry point
```

---

## Design Decisions

### State Management
Used React's built-in `useState` with a custom `useLocalStorage` hook instead of Redux or Zustand. The app's state is simple enough that prop drilling through a single-level component tree is clear and maintainable, while localStorage ensures data persists across browser sessions.

### Tailwind CSS v4
Adopted Tailwind CSS v4 which uses `@import "tailwindcss"` instead of the legacy `@tailwind` directives. Dark mode uses `@custom-variant dark (&:where(.dark, .dark *))` for class-based toggling (v4's default is media-query-based).

### Native Drag & Drop
Chose the native HTML5 Drag and Drop API over libraries like `dnd-kit` or `react-beautiful-dnd` to keep the bundle small and avoid extra dependencies for a straightforward reorder operation.

### Component Architecture
Each component is self-contained with its own styling. The `TaskCard` component handles both card and list view layouts within a single file, using the `isCardView` prop to switch rendering paths — avoiding duplication while keeping the logic co-located.

### Icon Library
Uses `lucide-react` for consistent, tree-shakeable SVG icons across the application instead of inline SVGs, providing better maintainability and a smaller bundle (only used icons are imported).

### Testing Strategy
Tests focus on user-facing behavior using React Testing Library's queries (`getByText`, `getByRole`, `getByTitle`, `getByPlaceholderText`) rather than implementation details. Each component's test file covers rendering, user interactions, and callback invocations.

---

## Browser Support

- Chrome 90+
- Firefox 90+
- Safari 15+
- Edge 90+
