# GitHubStreak

GitHubStreak helps developers stay consistent. Sign in with GitHub, track your coding streak, climb the leaderboard, earn badges, and join squads with other developers.

**Live app:** [https://www.ggithubstreak.com](https://www.ggithubstreak.com)

[![CI](https://github.com/Githubstreak/Githubstreak-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Githubstreak/Githubstreak-frontend/actions/workflows/ci.yml)

## Screenshots

| Landing page | Dashboard |
| --- | --- |
| ![GitHubStreak landing page](docs/screenshots/landing.png) | ![GitHubStreak dashboard](docs/screenshots/dashboard.png) |

| Profile comparison | Community projects |
| --- | --- |
| ![GitHub profile comparison](docs/screenshots/memes.png) | ![Community projects page](docs/screenshots/projects.png) |

## What it does

- **Streak tracking** — current and longest GitHub contribution streaks, plus a daily reset countdown
- **Leaderboards** — ranked developers with search, sorting, and a top-three podium
- **Profiles** — personal stats, levels, achievements, freeze tokens, and embeddable badges
- **Squads and pledges** — group accountability and public streak commitments
- **Analytics** — contribution heatmaps, weekly calendars, and coding-pattern summaries
- **Profile comparison** — side-by-side GitHub stats with a shareable meme card

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Vite, React Router, Tailwind CSS, NextUI, Clerk |
| Backend | Express, MongoDB, Clerk, Octokit ([Githubstreak-backend](https://github.com/Githubstreak/Githubstreak-backend)) |
| Hosting | Vercel (frontend), production API at `https://api.ggithubstreak.com` |
| Quality | Vitest, Testing Library, ESLint, GitHub Actions |

## Architecture

```text
Browser (React + Vite)
        │
        │  Clerk session token
        ▼
Express API  ──►  MongoDB (users, streaks, squads, pledges)
        │
        └──►  GitHub API (contributions, profiles)
```

The frontend never talks to MongoDB directly. Pages and hooks call the Express API through a shared Axios client. Backend responses are normalized in `src/utils/transforms.js` so UI components stay stable if the API shape changes.

Authenticated routes send a Clerk JWT. Public routes such as the leaderboard and embeddable badges do not require sign-in.

## Run locally

### Prerequisites

- Node.js 20+
- npm
- A Clerk publishable key
- The [GitHubStreak backend](https://github.com/Githubstreak/Githubstreak-backend) running locally, or the production API

### Frontend

```bash
git clone https://github.com/Githubstreak/Githubstreak-frontend.git
cd Githubstreak-frontend
cp .env.example .env
```

Edit `.env` and set `VITE_CLERK_PUBLISHABLE_KEY`. To use a local backend:

```bash
# .env
VITE_API_URL=http://localhost:3001
```

Then:

```bash
npm install
npm run dev
```

The app starts at [http://localhost:5173](http://localhost:5173).

### Backend

```bash
git clone https://github.com/Githubstreak/Githubstreak-backend.git
cd Githubstreak-backend
npm install
npm run dev
```

Follow the backend README for MongoDB, Clerk, and GitHub credentials. The frontend expects the API on port `3001` during development.

### Tests and production build

```bash
npm test
npm run lint
npm run build
```

## Project layout

```text
src/
  APIs/          HTTP clients for users, squads, pledges, and badges
  components/    Dashboard widgets, nav, badges, squads
  Pages/         Route-level screens
  sections/      Landing page and leaderboard sections
  utils/         Streak math, API transforms, quotes
```

## Contributing

See [contributing.md](contributing.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

This project is licensed under the [MIT License](LICENSE).
