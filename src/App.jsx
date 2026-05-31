import { useState, useCallback } from 'react';
import { MoodSelector } from './components/MoodSelector';
import { PlacesList } from './components/PlacesList';
import { MapView } from './components/MapView';
import { useUserLocation } from './hooks/useUserLocation';
import { usePlaces } from './hooks/usePlaces';
import './App.css';

function App() {
  const [mood, setMood] = useState(null);
  const [map, setMap] = useState(null);
  const { location, error: locationError, loading: locationLoading } = useUserLocation();
  const { places, loading: placesLoading, error: placesError, searchPlaces } = usePlaces();

  const handleMoodSelect = useCallback(
    (selectedMood) => {
      setMood(selectedMood);
      if (map && location) {
        searchPlaces(map, location, selectedMood);
      }
    },
    [map, location, searchPlaces]
  );

  const handleMapLoad = useCallback(
    (mapInstance) => {
      setMap(mapInstance);
      if (mood && location) {
        searchPlaces(mapInstance, location, mood);
      }
    },
    [mood, location, searchPlaces]
  );

  if (locationLoading) {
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

        {location && (
          <MapView center={location} places={places} onMapLoad={handleMapLoad} />
        )}

        <PlacesList places={places} loading={placesLoading} error={placesError} />
      </main>
    </div>
  );
}

export default App;
