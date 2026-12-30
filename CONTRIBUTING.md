# Contributing to FocusBoard

Thanks for considering a contribution.

## Before you start

1. Check existing issues and pull requests to avoid duplicate work.
2. For substantial changes, open an issue to discuss the approach.
3. Keep pull requests focused and explain the user benefit.

## Development workflow

```bash
npm install
npm run dev
npm test
npm run build
```

## Pull request checklist

- [ ] The change solves a clearly described problem.
- [ ] The interface remains usable on narrow screens.
- [ ] New logic includes tests where practical.
- [ ] `npm test` passes.
- [ ] `npm run build` succeeds.
- [ ] Documentation is updated when behavior changes.

Use clear commit messages, for example: `Add task search keyboard shortcut`.

## Code style

- Use functional React components and hooks.
- Keep reusable, non-UI logic in `src/lib/`.
- Prefer semantic HTML and accessible labels.
- Avoid adding dependencies for functionality that can be implemented simply.