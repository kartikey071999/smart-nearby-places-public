# Smart Nearby Places Recommender

A location-based recommendation app that suggests nearby places based on your mood — combining real-world UX thinking with API integration and frontend data handling.

## What It Does

- User enters a mood (Work, Date, Quick Bite, Budget)
- App recommends nearby places with distance, ratings & open hours
- Results are displayed on an interactive map and sortable list

## Features

- **Mood-based search** — Choose from Work, Date, Quick Bite, or Budget
- **Real-time location** — Uses browser geolocation to find places near you
- **Interactive map** — See all recommended spots on a Google Map
- **Smart filtering** — Sort by distance or rating, filter by open status
- **Distance calculation** — Shows how far each place is from you

## Tech Stack

- **Language/Framework:** JavaScript / React
- **Build Tool:** Vite
- **Maps:** Google Maps JavaScript API
- **Places:** Google Places API
- **Map Components:** `@vis.gl/react-google-maps`
- **Core Logic:** Filters + sorting logic

## Why It's Strong

- Shows real-world UX thinking
- Demonstrates API integration (Maps + Places)
- Frontend logic + data handling
- Dynamic filtering and real-time user preferences

## Getting Started

### 1. Get a Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project and enable:
   - Maps JavaScript API
   - Places API
3. Create an API key and restrict it to these APIs

### 2. Configure the project

```bash
# Copy the env example and add your key
cp .env.example .env
# Edit .env and paste your API key
```

### 3. Install & Run (Bun-first)

```bash
bun run setup
bun install
bun run dev
```

Open http://localhost:5173 in your browser.

If you prefer npm:

```bash
npm install
npm run dev
```

### New to JS from Python?

- Run `bun run help` for a quick command + folder guide
- Read [`docs/PROJECT_GUIDE.md`](docs/PROJECT_GUIDE.md) for a Python-to-JS project map

## Project Structure

```
docs/
└── PROJECT_GUIDE.md      # Python-to-JS navigation notes
scripts/
├── help.js               # Quick helper output in terminal
└── setup.js              # Creates .env from .env.example
src/
├── components/
│   ├── MapView.jsx        # Google Maps with markers
│   ├── MoodSelector.jsx   # Mood selection UI
│   ├── PlaceCard.jsx      # Individual place card
│   └── PlacesList.jsx     # List with sorting/filtering
├── hooks/
│   ├── usePlaces.js       # Places API search logic
│   └── useUserLocation.js # Browser geolocation
├── config.js              # API keys, mood mappings, constants
├── App.jsx                # Main app component
└── App.css                # Styles
```

## Resume Line

> Built a location-based recommendation app using Maps & Places APIs with dynamic filtering and real-time user preferences.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.
