import { useState, useCallback } from 'react';
import { MOOD_MAPPINGS, DEFAULT_RADIUS } from '../config';

export function usePlaces() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchPlaces = useCallback((map, location, mood, radius = DEFAULT_RADIUS) => {
    if (!map || !location || !mood) return;

    const moodConfig = MOOD_MAPPINGS[mood];
    if (!moodConfig) return;

    setLoading(true);
    setError(null);

    const service = new window.google.maps.places.PlacesService(map);

    const request = {
      location: new window.google.maps.LatLng(location.lat, location.lng),
      radius,
      type: moodConfig.types,
      keyword: moodConfig.keywords,
    };

    service.nearbySearch(request, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        const enriched = results.map((place) => ({
          id: place.place_id,
          name: place.name,
          rating: place.rating || 0,
          totalRatings: place.user_ratings_total || 0,
          vicinity: place.vicinity,
          isOpen: place.opening_hours?.isOpen() ?? null,
          priceLevel: place.price_level,
          location: {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          },
          photo: place.photos?.[0]?.getUrl({ maxWidth: 400 }),
          distance: getDistance(location, {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          }),
        }));
        setPlaces(enriched);
      } else {
        setError(`Places search failed: ${status}`);
        setPlaces([]);
      }
      setLoading(false);
    });
  }, []);

  return { places, loading, error, searchPlaces };
}

// Haversine formula for distance in km
function getDistance(from, to) {
  const R = 6371;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}
