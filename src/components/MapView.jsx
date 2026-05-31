import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { GOOGLE_MAPS_API_KEY } from '../config';

export function MapView({ center, places, onMapLoad }) {
  console.log('[UI][MapView] Rendering map view:', {
    center,
    placesCount: places.length,
  });

  if (!GOOGLE_MAPS_API_KEY) {
    console.warn('[UI][MapView] Missing VITE_GOOGLE_MAPS_API_KEY, showing placeholder');
    return (
      <div className="map-placeholder">
        <p>Add your Google Maps API key to <code>.env</code> to enable the map.</p>
      </div>
    );
  }

  return (
    <div className="map-container">
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} libraries={['places']}>
        <Map
          defaultCenter={center}
          defaultZoom={14}
          mapId="smart-nearby-places"
          onTilesLoaded={(e) => {
            console.log('[UI][MapView] Map tiles loaded, map instance ready');
            onMapLoad?.(e.map);
          }}
          style={{ width: '100%', height: '400px' }}
        >
          {/* User location marker */}
          <AdvancedMarker position={center}>
            <Pin background="#4285f4" borderColor="#1a73e8" glyphColor="#fff" />
          </AdvancedMarker>

          {/* Place markers */}
          {places.map((place) => (
            <AdvancedMarker key={place.id} position={place.location} title={place.name}>
              <Pin background="#ea4335" borderColor="#c5221f" glyphColor="#fff" />
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>
    </div>
  );
}
