import { useState, useCallback } from 'react';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import { searchMovies, getMovieById } from '../services/api';
import './Home.css';

export default function Home() {
  const [searchValue, setSearchValue] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState('');

  const doSearch = useCallback(async () => {
    const query = searchValue?.trim();
    if (!query) {
      setMovies([]);
      setError('');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await searchMovies(query);
      if (data.Response === 'False') {
        setMovies([]);
        setError(data.Error || 'No results found.');
      } else {
        setMovies(data.Search || []);
      }
    } catch (err) {
      setMovies([]);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [searchValue]);

  const handleSelectMovie = useCallback(async (movie) => {
    if (!movie?.imdbID) return;
    setModalError('');
    setModalLoading(true);
    setSelectedMovie(null);
    try {
      const details = await getMovieById(movie.imdbID);
      setSelectedMovie(details);
    } catch {
      setModalError('Could not load movie details.');
    } finally {
      setModalLoading(false);
    }
  }, []);

  const closeModal = useCallback(() => {
    setSelectedMovie(null);
    setModalError('');
  }, []);

  return (
    <div className="home">
      <Header
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSearchSubmit={doSearch}
      />
      <main className="home-main">
        <section className="home-section">
          {loading && (
            <div className="home-loading">
              <div className="spinner" aria-hidden="true" />
              <p>Searching movies...</p>
            </div>
          )}
          {!loading && error && (
            <div className="home-message home-error">{error}</div>
          )}
          {!loading && !error && movies.length === 0 && searchValue.trim() && (
            <div className="home-message">No movies found. Try another search.</div>
          )}
          {!loading && !error && movies.length === 0 && !searchValue.trim() && (
            <div className="home-message home-hero">
              Search for movies using the bar above.
            </div>
          )}
          {!loading && movies.length > 0 && (
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onSelect={handleSelectMovie}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      {modalLoading && (
        <div className="modal-backdrop" role="status" aria-label="Loading">
          <div className="home-loading">
            <div className="spinner" />
            <p>Loading details...</p>
          </div>
        </div>
      )}
      {modalError && !modalLoading && (
        <div
          className="modal-backdrop"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className="modal-content modal-error-content">
            <p className="error-message">{modalError}</p>
            <button type="button" className="auth-button" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
