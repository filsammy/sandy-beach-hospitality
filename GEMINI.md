# GEMINI.md

## Project Overview

This is a website for **Sandy Beach Hospitality**, a luxury hospitality group in the Philippines. The site is built as a single-page application using the following modern web technologies:

*   **Framework:** [Next.js](https://nextjs.org/) (v16)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) (v4) with a custom theme.
*   **UI/Animation:** [Framer Motion](https://www.framer.com/motion/) for animations and `yet-another-react-lightbox` for image previews.
*   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) for global state.
*   **AI Chat Butler:** A key feature is the "Sunny" AI assistant, which uses a hybrid approach:
    *   It intelligently switches between a local [Ollama](https://ollama.ai/) instance and the [Google Gemini API](https://ai.google.dev/).
    *   It uses a knowledge base (`src/knowledge/knowledge-base.json`) to provide context-aware responses.
    *   The AI's persona is designed to be refined, attentive, and sophisticated, reflecting the brand's luxury positioning.

The application's front page is composed of multiple sections to create a comprehensive, single-page experience.

## Building and Running

To run this project in a development environment, use one of the following commands:

```bash
# Using npm
npm run dev

# Using pnpm
pnpm dev

# Using yarn
yarn dev
```

This will start the development server, typically on [http://localhost:3000](http://localhost:3000).

### Key Scripts

*   `npm run dev`: Starts the development server.
*   `npm run build`: Creates a production-ready build of the application.
*   `npm run start`: Starts the production server (requires a build to be created first).
*   `npm run lint`: Runs ESLint to check for code quality and style issues.

## Development Conventions

*   **Component-Based Architecture:** The UI is built with React components, organized into:
    *   `src/components/layout`: For global components like the header and footer.
    *   `src/components/sections`: For the different content blocks on the main page.
    *   `src/components/ui`: For reusable UI elements.
*   **Styling:** Tailwind CSS is the primary styling solution. Custom styles and brand colors are defined in `tailwind.config.ts`. The `clsx` and `tailwind-merge` utilities are used for conditional and intelligent class name management.
*   **AI Integration:** The AI logic is centralized in `src/lib/ai-service.ts`. The AI's knowledge base can be updated by modifying `src/knowledge/knowledge-base.json`.
*   **Code Quality:** The project uses ESLint for static code analysis, with rules configured in `eslint.config.mjs`.
*   **Fonts:** The project uses a combination of local fonts (`RocaTwo-Bold.woff`) and fonts from Google Fonts (`Roboto`, `Roboto_Slab`). These are configured in `src/app/layout.tsx`.
