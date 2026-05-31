# Contributing to Smart Nearby Places Recommender

Thanks for your interest in contributing! Here's how you can help.

## Getting Started

1. **Fork** this repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/<your-username>/smart-nearby-places.git
   cd smart-nearby-places
   ```
3. **Install dependencies:**
   ```bash
   bun install
   ```
4. **Set up environment:**
   ```bash
   bun run setup
   # Add your Google Maps API key to .env after setup creates it
   ```
5. **Run the dev server:**
   ```bash
   bun run dev
   ```

If you prefer npm, `npm install`, `cp .env.example .env`, and `npm run dev` still work.

## How to Contribute

### Reporting Bugs

- Open an issue with a clear title and description
- Include steps to reproduce the bug
- Add screenshots if applicable

### Suggesting Features

- Open an issue describing the feature and why it would be useful
- Discuss before implementing large changes

### Submitting Changes

1. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes
3. Run the linter:
   ```bash
   bun run lint
   ```
4. Commit with a clear message:
   ```bash
   git commit -m "Add: brief description of change"
   ```
5. Push to your fork and open a Pull Request

## Code Guidelines

- Use functional React components with hooks
- Keep components small and focused
- Place reusable logic in `src/hooks/`
- Follow existing code style (ESLint config is provided)
- Do not commit API keys or secrets

## Project Structure

```
src/
├── components/    # UI components (MapView, MoodSelector, PlaceCard, PlacesList)
├── hooks/         # Custom hooks (usePlaces, useUserLocation)
├── config.js      # API keys, mood mappings, constants
├── App.jsx        # Main app component
└── App.css        # Styles
```

## Need Help?

Open an issue if you have questions or need guidance on where to start.
