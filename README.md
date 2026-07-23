# 🌸 Bloom Notes

A soft, floral, glassmorphic productivity app for notes and tasks — built with React 19, Redux Toolkit, React Router, MUI v7, and Tailwind CSS v4. Everything is saved to your browser's Local Storage, no backend required.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Tech stack

- **React 19** — functional components + hooks only
- **Redux Toolkit** — `notesSlice`, `todoSlice`, `themeSlice`, persisted to Local Storage
- **React Router DOM** — Home, Notes, and To Do pages
- **MUI v7** — Cards, Dialogs, Snackbars, AppBar, Drawer, Accordion, Chips, and more
- **Tailwind CSS v4** — CSS-first `@theme` tokens for the color palette and utility classes (Tailwind's base reset is disabled so it plays nicely with MUI)

## Project structure

```
src/
  components/   Reusable UI: NavBar, cards, dialogs, empty states, floral background
  pages/        Home, Notes, Todo
  redux/        store.js + notesSlice, todoSlice, themeSlice
  hooks/        (reserved for future custom hooks)
  utils/        dateUtils, localStorage persistence helpers
  styles/       MUI theme (light + dark palettes)
  assets/       static assets
```

## Features

- **Notes** — add, edit, delete, search by title/content, sort (newest, oldest, A–Z), created/updated timestamps
- **To Do** — add, edit, delete, complete/undo, due dates, priority (Low/Medium/High), filters (All/Pending/Completed/High Priority), search, completed tasks tucked into a collapsible section
- **Light & dark themes** — elegant floral backgrounds for each mode, toggle saved to Local Storage
- **Local Storage persistence** — your notes and tasks are still there when you come back

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run preview` — preview the production build
- `npm run lint` — run oxlint
