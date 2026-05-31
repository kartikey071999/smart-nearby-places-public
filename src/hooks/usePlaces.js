import { useState, useCallback } from 'react';
import { MOOD_MAPPINGS, DEFAULT_RADIUS } from '../config';

export function usePlaces() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchPlaces = useCallback((map, location, mood, radius = DEFAULT_RADIUS) => {
    console.log('[Places] searchPlaces called with:', {
      hasMap: Boolean(map),
      location,
      mood,
      radius,
    });

    if (!map || !location || !mood) {
      console.warn('[Places] searchPlaces aborted because required inputs are missing');
      return;
    }

    const moodConfig = MOOD_MAPPINGS[mood];
    if (!moodConfig) {
      console.warn('[Places] searchPlaces aborted because mood config was not found:', mood);
      return;
    }

    console.log('[Places] Using mood configuration:', moodConfig);

    setLoading(true);
    setError(null);

    if (!window.google?.maps?.places?.PlacesService) {
      console.error('[Places] Google Places service is not available on window.google');
      setError('Google Places service is not available');
      setLoading(false);
      return;
    }

    const service = new window.google.maps.places.PlacesService(map);

    const request = {
      location: new window.google.maps.LatLng(location.lat, location.lng),
      radius,
      type: moodConfig.types,
      keyword: moodConfig.keywords,
    };

    console.log('[Places] Sending nearbySearch request:', {
      radius: request.radius,
      types: request.type,
      keyword: request.keyword,
      center: location,
    });

    service.nearbySearch(request, (results, status) => {
      console.log('[Places] nearbySearch callback received:', {
        status,
        resultsCount: results?.length ?? 0,
      });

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

        console.log('[Places] Enriched places created:', {
          count: enriched.length,
          preview: enriched.slice(0, 3).map((p) => ({
            id: p.id,
            name: p.name,
            rating: p.rating,
            distanceKm: Number(p.distance.toFixed(2)),
          })),
        });

        setPlaces(enriched);
      } else {
        console.error('[Places] Places search failed:', status);
        setError(`Places search failed: ${status}`);
        setPlaces([]);
      }

      console.log('[Places] searchPlaces completed, setting loading=false');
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
