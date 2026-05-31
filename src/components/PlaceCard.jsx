export function PlaceCard({ place }) {
  const { name, rating, totalRatings, vicinity, isOpen, distance, photo, priceLevel } = place;

  return (
    <div className="place-card">
      {photo && (
        <div className="place-photo">
          <img src={photo} alt={name} loading="lazy" />
        </div>
      )}
      <div className="place-info">
        <h3>{name}</h3>
        <p className="place-address">{vicinity}</p>
        <div className="place-meta">
          <span className="place-rating">
            ⭐ {rating.toFixed(1)} ({totalRatings})
          </span>
          <span className="place-distance">📍 {distance.toFixed(1)} km</span>
          {isOpen !== null && (
            <span className={`place-status ${isOpen ? 'open' : 'closed'}`}>
              {isOpen ? '🟢 Open' : '🔴 Closed'}
            </span>
          )}
          {priceLevel !== undefined && (
            <span className="place-price">{'$'.repeat(priceLevel)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
