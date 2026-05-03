# The Foot'BB'all App

A multi-league football stats SPA — standings, top scorers, fixtures, and results across six European leagues, with dark mode and persistent preferences.

**Live:** https://the-footbball-app.web.app

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0.7-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?logo=bootstrap&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase%20Hosting-deployed-FFCA28?logo=firebase&logoColor=black)
![CI/CD](https://img.shields.io/badge/GitHub%20Actions-auto%20deploy-2088FF?logo=github-actions&logoColor=white)

## Features

- **6 leagues** — Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Eredivisie
- **Full standings table** — position, played, W/D/L, GF, GA, GD, points, and team crests
- **Top scorers** — top 10 players with goals and assists per league
- **Fixtures and results** — upcoming matches and finished scores for the current matchday
- **Dark mode** — toggle between light and dark themes; preference persisted across sessions
- **League preference** — last selected league restored on next visit via localStorage
- **Automatic CI/CD** — every push to `master` builds and deploys to Firebase via GitHub Actions

## Architecture

This app does not call football APIs directly. All data is fetched through the **the-gooners-world-api** (a separate AWS Lambda + API Gateway proxy). The app hits the `/proxy/football` endpoint on that gateway, authenticated with an API key.

```
Browser  →  VITE_API_BASE/proxy/football?type=standings&league=PL
                            ↓
                  AWS API Gateway  →  Lambda  →  football-data.org
```

A 15-minute in-memory cache in `src/api/football.js` prevents redundant calls during a session.

## Screenshots

> Screenshots coming soon

## Setup & Run

**Prerequisites:** Node 20+

1. Clone the repo and install dependencies:

```bash
git clone https://github.com/bhavikbhoir/FootBBall-App.git
cd FootBBall-App
npm install
```

2. Create `.env.local` in the project root:

```
VITE_API_BASE=https://your-api-gateway-url.amazonaws.com/dev
VITE_API_GW_KEY=your-api-gateway-key
```

`VITE_API_BASE` must point to a running instance of [the-gooners-world-api](https://github.com/bhavikbhoir/the-gooners-world-api).

3. Start the dev server:

```bash
npm run dev
```

### Build & Deploy

```bash
npm run build     # production build → /build
npm run preview   # serve the production build locally
npm run deploy    # build + deploy to Firebase (requires firebase-tools login)
```

Pushes to `master` auto-deploy via GitHub Actions — no manual deploy needed in normal workflow.

## Related Repos

- [the-gooners-world-api](https://github.com/bhavikbhoir/the-gooners-world-api) — AWS Lambda + API Gateway backend that this app calls for all football data

## Credits

Created by [Bhavik Bhoir](https://bhavikbhoir.pb.online/aboutme)  
Data from [football-data.org](https://www.football-data.org)
