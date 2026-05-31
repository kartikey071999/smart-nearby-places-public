export const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export const MOOD_MAPPINGS = {
  work: {
    label: 'Work',
    icon: '💼',
    types: ['cafe', 'library', 'coworking_space'],
    keywords: 'quiet wifi workspace',
  },
  date: {
    label: 'Date',
    icon: '❤️',
    types: ['restaurant', 'bar', 'park'],
    keywords: 'romantic ambiance cozy',
  },
  'quick-bite': {
    label: 'Quick Bite',
    icon: '🍔',
    types: ['restaurant', 'meal_takeaway', 'cafe'],
    keywords: 'fast food quick',
  },
  budget: {
    label: 'Budget',
    icon: '💰',
    types: ['restaurant', 'cafe', 'bakery'],
    keywords: 'cheap affordable budget',
  },
};

export const DEFAULT_RADIUS = 3000; // meters
export const DEFAULT_CENTER = { lat: 28.6139, lng: 77.209 }; // Delhi fallback
