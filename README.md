# DevPrep - Interview Mastery

A comprehensive, beautifully designed interview preparation web application built with React, TypeScript, and Vite. DevPrep helps developers prepare for technical interviews with handwritten-style notes, curated video content, mock coding interviews, and progress tracking.

## Features

### Study Tracks
Eight essential domains covering the full spectrum of technical interviews:
- **TypeScript** - From basics to advanced type manipulation
- **Testing** - Unit, integration, and E2E testing
- **DSA** - Data Structures & Algorithms
- **System Design** - Scalable distributed systems
- **Backend (Node.js)** - Server-side patterns with Express
- **Cloud** - AWS, Docker, Kubernetes, CI/CD
- **React.js** - Components, hooks, state management
- **PHP** - Frameworks and REST APIs

### Handwritten Notes
A skeuomorphic notebook experience with 3D page-flip animations. Notes are rendered on lined paper with margin lines, hole punches, and a leather book spine.

### Mock Coding Interview
- Configurable difficulty and question count
- Built-in Monaco code editor (VS Code engine)
- Code execution with output panel
- Timed sessions with scoring and results
- Test case validation

### Recent Interview Questions
- 40+ curated questions from real interviews at Google, Amazon, Meta, Microsoft, Apple, Netflix, and more
- Filter by company, topic, difficulty
- Full-text search across questions and tags
- Community-verified answers

### Progress Tracking
- Per-module completion tracking
- Topic-level progress with circular progress indicators
- Persistent across sessions via localStorage
- Global progress bar in the navbar

### Bookmarking System
- Bookmark topics and individual modules
- Set target completion dates
- Mark bookmarks as completed

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [React Router v6](https://reactrouter.com/) | Client-side routing |
| [Monaco Editor](https://microsoft.github.io/monaco-editor/) | Code editor (mock interviews) |
| [Google Fonts](https://fonts.google.com/) | Typography (Roboto, Open Sans, Caveat, IBM Plex Mono) |

## Project Structure

```
src/
├── components/        # Shared components
│   ├── Layout.tsx     # App shell with Navbar
│   ├── Navbar.tsx     # Navigation bar with progress
│   └── ProtectedRoute.tsx
├── context/           # React Context providers
│   ├── AuthContext.tsx      # Authentication state
│   ├── BookmarkContext.tsx  # Bookmark management
│   └── ProgressContext.tsx  # Study progress tracking
├── data/              # Static content & topic data
│   ├── topics.ts      # Topic definitions & metadata
│   ├── recentQuestions.ts   # Interview questions database
│   └── topicData/     # Per-topic modules, notes, videos, Q&A
├── pages/             # Route-level page components
│   ├── Home.tsx       # Landing page with topic cards
│   ├── TopicDetail.tsx     # Topic modules, videos, notes, Q&A
│   ├── Notes.tsx      # Flip-book notebook experience
│   ├── MockInterview.tsx   # Coding interview simulator
│   ├── RecentQuestions.tsx  # Company interview questions
│   └── Login.tsx      # Authentication page
├── types/             # TypeScript type definitions
├── index.css          # Design system (CSS custom properties)
├── App.tsx            # Router & provider setup
└── main.tsx           # Entry point
```

## Design System

The app uses CSS custom properties for a consistent light theme:

- **Backgrounds**: `#f8f9fa` (primary), `#ffffff` (cards), `#f3f4f6` (elevated)
- **Text**: `#1a1a2e` (primary), `#5c5c6e` (secondary), `#9ca3af` (muted)
- **Accent**: `#b07d2f` (amber) with warm golden tones
- **Typography**: Roboto (headings), Open Sans (body), IBM Plex Mono (code), Caveat (handwritten notes)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/anup0022/interview-prep.git
cd interview-prep

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`.

### Build for Production

```bash
npm run build
```

Output is generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Data Storage

All user data is stored in the browser's `localStorage`:

| Key | Purpose |
|---|---|
| `devprep-user` | User profile (name, email) |
| `devprep-progress` | Module completion status |
| `devprep-bookmarks` | Bookmarked topics/modules with target dates |
| `devprep-results` | Mock interview results history |

No backend server or database is required.

## License

This project is for educational and personal use.
