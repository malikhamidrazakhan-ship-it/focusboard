# Architecture

FocusBoard is a client-side single-page application built with React and Vite.

## Main layers

- **UI components** (`src/components/`): task creation, task display, and empty states.
- **Application state** (`src/App.jsx`): owns task, filter, and search state and coordinates user actions.
- **Domain helpers** (`src/lib/tasks.js`): task creation, filtering, and progress calculations.
- **Persistence** (`src/lib/storage.js`): safely reads and writes the versioned local-storage record.

## Data flow

1. The app loads tasks from local storage.
2. User actions update React state.
3. An effect persists the updated task collection.
4. Search and filter results are derived from the current task state.

## Design decisions

The first release intentionally has no server dependency. This keeps setup simple and makes task content private to the browser profile. The trade-off is that data is not shared across devices and does not have cloud backup.