import './MovieCard.css';

/**
 * Single movie card for grid display. Shows poster, title, year.
 * Clicking triggers onSelect(movie).
 */
export default function MovieCard({ movie, onSelect }) {
  const { Title, Year, Poster, imdbID } = movie;
  const posterUrl = Poster && Poster !== 'N/A' ? Poster : null;

  return (
    <button
      type="button"
      className="movie-card"
      onClick={() => onSelect?.(movie)}
      aria-label={`View details for ${Title}`}
    >
      <div className="movie-card-poster-wrap">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt=""
            className="movie-card-poster"
            loading="lazy"
          />
        ) : (
          <div className="movie-card-placeholder">No image</div>
        )}
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{Title}</h3>
        <span className="movie-card-year">{Year}</span>
      </div>
    </button>
  );
}
