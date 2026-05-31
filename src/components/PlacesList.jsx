import { useState, useEffect } from 'react';
import { PlaceCard } from './PlaceCard';

export function PlacesList({ places, loading, error }) {
  const [sortBy, setSortBy] = useState('distance');
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    console.log('[UI][PlacesList] State updated:', {
      loading,
      error,
      incomingPlacesCount: places.length,
      sortBy,
      filterOpen,
    });
  }, [places, loading, error, sortBy, filterOpen]);

  if (loading) return <div className="loading">Searching nearby places...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!places.length) return null;

  let filtered = [...places];

  if (filterOpen) {
    filtered = filtered.filter((p) => p.isOpen === true);
  }

  filtered.sort((a, b) => {
    if (sortBy === 'distance') return a.distance - b.distance;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  console.log('[UI][PlacesList] Filtered and sorted results prepared:', {
    afterFilterAndSortCount: filtered.length,
    sortBy,
    filterOpen,
  });

  return (
    <div className="places-list">
      <div className="list-controls">
        <select
          value={sortBy}
          onChange={(e) => {
            console.log('[UI][PlacesList] Sort changed:', e.target.value);
            setSortBy(e.target.value);
          }}
        >
          <option value="distance">Sort by Distance</option>
          <option value="rating">Sort by Rating</option>
        </select>
        <label className="filter-toggle">
          <input
            type="checkbox"
            checked={filterOpen}
            onChange={(e) => {
              console.log('[UI][PlacesList] Open-now filter changed:', e.target.checked);
              setFilterOpen(e.target.checked);
            }}
          />
          Open now only
        </label>
      </div>
      <div className="places-grid">
        {filtered.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
      {filtered.length === 0 && <p className="no-results">No places match your filters.</p>}
    </div>
  );
}
