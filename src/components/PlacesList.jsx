import { useState } from 'react';
import { PlaceCard } from './PlaceCard';

export function PlacesList({ places, loading, error }) {
  const [sortBy, setSortBy] = useState('distance');
  const [filterOpen, setFilterOpen] = useState(false);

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

  return (
    <div className="places-list">
      <div className="list-controls">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="distance">Sort by Distance</option>
          <option value="rating">Sort by Rating</option>
        </select>
        <label className="filter-toggle">
          <input
            type="checkbox"
            checked={filterOpen}
            onChange={(e) => setFilterOpen(e.target.checked)}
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
