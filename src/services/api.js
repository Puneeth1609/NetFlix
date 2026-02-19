/**
 * OMDb API service for searching and fetching movie details.
 * Base URL: https://www.omdbapi.com/
 */

import axios from 'axios';

const BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = '85e9751f';

const api = axios.create({
  baseURL: BASE_URL,
  params: { apikey: API_KEY },
  timeout: 10000,
});

/**
 * Search movies by title.
 * @param {string} query - Search term (s parameter)
 * @returns {Promise<{ Search: Array, totalResults: string, Response: string }>}
 */
export const searchMovies = async (query) => {
  if (!query?.trim()) {
    return { Search: [], totalResults: '0', Response: 'True' };
  }
  const { data } = await api.get('/', { params: { s: query.trim() } });
  return data;
};

/**
 * Fetch full movie details by IMDb ID.
 * @param {string} imdbID
 * @returns {Promise<Object>} Movie details (Plot, Genre, imdbRating, Director, etc.)
 */
export const getMovieById = async (imdbID) => {
  if (!imdbID) throw new Error('imdbID is required');
  const { data } = await api.get('/', { params: { i: imdbID } });
  return data;
};

export default api;
