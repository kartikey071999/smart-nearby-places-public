import { useState, useEffect } from 'react';
import { DEFAULT_CENTER } from '../config';

export function useUserLocation() {
  const geolocationSupported = typeof navigator !== 'undefined' && Boolean(navigator.geolocation);

  const [location, setLocation] = useState(geolocationSupported ? null : DEFAULT_CENTER);
  const [error, setError] = useState(
    geolocationSupported ? null : 'Geolocation is not supported by your browser'
  );
  const [loading, setLoading] = useState(geolocationSupported);

  useEffect(() => {
    console.log('[Location] Hook initialized, requesting browser geolocation');

    if (!geolocationSupported) {
      console.warn('[Location] Geolocation is not supported, falling back to default center');
      return;
    }

    console.log('[Location] Calling getCurrentPosition with options:', {
      enableHighAccuracy: true,
      timeout: 10000,
    });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        console.log('[Location] Geolocation success:', {
          coords: nextLocation,
          accuracyMeters: position.coords.accuracy,
        });

        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        console.error('[Location] Geolocation failed, using fallback center:', {
          code: err.code,
          message: err.message,
        });
        setError(err.message);
        setLocation(DEFAULT_CENTER);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [geolocationSupported]);

  return { location, error, loading };
}
