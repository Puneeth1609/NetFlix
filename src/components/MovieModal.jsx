import { useEffect } from 'react';
import './MovieModal.css';

/**
 * Modal showing full movie details: Plot, Genre, IMDb Rating, Director.
 * Backdrop click or close button calls onClose.
 */
export default function MovieModal({ movie, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!movie) return null;

  const {
    Title,
    Year,
    Poster,
    Plot,
    Genre,
    imdbRating,
    Director,
  } = movie;
  const posterUrl = Poster && Poster !== 'N/A' ? Poster : null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-content">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <div className="modal-body">
          {posterUrl && (
            <div className="modal-poster-wrap">
              <img src={posterUrl} alt="" className="modal-poster" />
            </div>
          )}
          <div className="modal-details">
            <h2 id="modal-title" className="modal-title">
              {Title} {Year && `(${Year})`}
            </h2>
            {Genre && (
              <p className="modal-meta">
                <strong>Genre:</strong> {Genre}
              </p>
            )}
            {Director && Director !== 'N/A' && (
              <p className="modal-meta">
                <strong>Director:</strong> {Director}
              </p>
            )}
            {imdbRating && imdbRating !== 'N/A' && (
              <p className="modal-meta">
                <strong>IMDb Rating:</strong> {imdbRating}
              </p>
            )}
            {Plot && Plot !== 'N/A' && (
              <p className="modal-plot">{Plot}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
