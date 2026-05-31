import { MOOD_MAPPINGS } from '../config';

export function MoodSelector({ selectedMood, onSelect }) {
  return (
    <div className="mood-selector">
      <h2>How are you feeling?</h2>
      <div className="mood-grid">
        {Object.entries(MOOD_MAPPINGS).map(([key, { label, icon }]) => (
          <button
            key={key}
            className={`mood-btn ${selectedMood === key ? 'active' : ''}`}
            onClick={() => {
              console.log('[UI][MoodSelector] Mood button clicked:', {
                key,
                label,
              });
              onSelect(key);
            }}
          >
            <span className="mood-icon">{icon}</span>
            <span className="mood-label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
