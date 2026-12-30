# FocusBoard

**Make room for what matters.**

FocusBoard is a clean, local-first task board for planning a day, keeping priorities visible, and finishing work without unnecessary clutter. It runs in the browser and stores tasks on the device using `localStorage`—no account or backend required.

## Features

- Create, complete, and delete tasks.
- Set a priority and an optional due date.
- Search tasks by title or notes.
- Filter by all, active, or completed tasks.
- See a live progress summary.
- Persist tasks locally between visits.
- Responsive layout for desktop and mobile.
- Keyboard-friendly form controls and semantic markup.

## Quick start

### Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm 9+

### Install and run

```bash
git clone https://github.com/malikhamidrazakhan-ship-it/focusboard.git
cd focusboard
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run the unit test suite |
| `npm run test:watch` | Run tests in watch mode |

## How data is stored

Tasks are saved in the browser's `localStorage` under the key `focusboard.tasks.v1`. Data stays in the current browser profile and is not synchronized between devices. Clearing browser storage removes locally saved tasks.

## Project structure

```text
focusboard/
├── docs/
│   ├── architecture.md
│   └── roadmap.md
├── src/
│   ├── components/
│   │   ├── EmptyState.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskItem.jsx
│   ├── lib/
│   │   ├── storage.js
│   │   └── tasks.js
│   ├── test/
│   │   ├── setup.js
│   │   └── tasks.test.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
└── vite.config.js
```

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. For larger changes, open an issue first to discuss the proposal.

## Security

Please see [SECURITY.md](SECURITY.md) for responsible disclosure guidance.

## License

FocusBoard is available under the [MIT License](LICENSE).
