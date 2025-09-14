import React from 'react';
import '../component/searchresults.css';

function SearchResults({ movies, isVisible, onResultClick }) {
  if (!isVisible || movies.length === 0) {
    return null;
  }
  
  return (
    <div className="search-results">
      <ul>
        {movies.map(movie => (
          <li key={movie._id || movie.link}>
            <a 
              href={movie.link} 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={onResultClick}
            >
              <div className="movie-info">
                <span>{`${movie.pelicula} (${movie.año})`}</span>
                <span className="movie-rating">{movie.rating}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchResults;