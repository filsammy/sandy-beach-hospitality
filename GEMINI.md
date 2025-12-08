# Sandy Beach Hospitality Project

## Project Overview

This is a Next.js project for "Sandy Beach Hospitality", a hotel chain in the Philippines. The project aims to provide an online presence for their properties and services, incorporating modern web technologies and AI features. It utilizes React for the frontend, Tailwind CSS for styling, and Google Gemini for an AI Concierge.

## Building and Running

To build and run this project, you need to have Node.js and npm installed.

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Set up environment variables:**
    Create a `.env.local` file by copying `.env.example` (if it exists) and add your Gemini API key to it.

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

## Development Conventions

*   **Styling:** The project uses Tailwind CSS for styling.
*   **Linting:** ESLint is configured with `@typescript-eslint/parser`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, and `eslint-plugin-jsx-a11y` for code quality and adherence to best practices. The linting script can be run with `npm run lint`.
*   **State Management:** Zustand is used for state management.
*   **Components:** Components are organized in the `src/components` directory.
