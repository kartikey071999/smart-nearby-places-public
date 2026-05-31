import { useState, useCallback, useEffect } from 'react';
import { MoodSelector } from './components/MoodSelector';
import { PlacesList } from './components/PlacesList';
import { MapView } from './components/MapView';
import { useUserLocation } from './hooks/useUserLocation';
import { usePlaces } from './hooks/usePlaces';
import './App.css';

function App() {
  console.log('[App] Render start');

  const [mood, setMood] = useState(null);
  const [map, setMap] = useState(null);
  const { location, error: locationError, loading: locationLoading } = useUserLocation();
  const { places, loading: placesLoading, error: placesError, searchPlaces } = usePlaces();

  useEffect(() => {
    console.log('[App] Mood changed:', mood);
  }, [mood]);

  useEffect(() => {
    console.log('[App] Location state changed:', {
      location,
      locationLoading,
      locationError,
    });
  }, [location, locationLoading, locationError]);

  useEffect(() => {
    console.log('[App] Places state changed:', {
      placesCount: places.length,
      placesLoading,
      placesError,
    });
  }, [places, placesLoading, placesError]);

  const handleMoodSelect = useCallback(
    (selectedMood) => {
      console.log('[App] Mood selected by user:', selectedMood);
      setMood(selectedMood);
      if (map && location) {
        console.log('[App] Triggering places search from mood selection');
        searchPlaces(map, location, selectedMood);
      } else {
        console.log('[App] Search skipped after mood selection (waiting for map/location):', {
          hasMap: Boolean(map),
          hasLocation: Boolean(location),
        });
      }
    },
    [map, location, searchPlaces]
  );

  const handleMapLoad = useCallback(
    (mapInstance) => {
      console.log('[App] Map loaded and instance received');
      setMap(mapInstance);
      if (mood && location) {
        console.log('[App] Triggering places search from map load');
        searchPlaces(mapInstance, location, mood);
      } else {
        console.log('[App] Search skipped after map load (waiting for mood/location):', {
          hasMood: Boolean(mood),
          hasLocation: Boolean(location),
        });
      }
    },
    [mood, location, searchPlaces]
  );

  if (locationLoading) {
    console.log('[App] Showing loading screen while location is resolving');
    return (
      <div className="app-loading">
        <div className="spinner" />
        <p>Getting your location...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📍 Smart Nearby Places</h1>
        <p className="tagline">Find the perfect spot based on your mood</p>
        {locationError && <p className="location-warning">⚠️ Using default location: {locationError}</p>}
      </header>

      <main>
        <MoodSelector selectedMood={mood} onSelect={handleMoodSelect} />

        {location && <MapView center={location} places={places} onMapLoad={handleMapLoad} />}

        <PlacesList places={places} loading={placesLoading} error={placesError} />
      </main>
    </div>
  );
}

export default App;
