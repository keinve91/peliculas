import React, { useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce'; // Asegúrate de que esta ruta sea correcta
import PeliService from '../services/PeliService'; // Asegúrate de que esta ruta sea correcta
import SearchResults from './SearchResults'; // Asegúrate de que esta ruta sea correcta
import logo from '../assets/logo.png'; // Asegúrate de que esta ruta sea correcta
import '../component/header.css'; // O el nombre de tu archivo de estilos

export default function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isResultsVisible, setResultsVisible] = useState(false);
  
  // Usamos el hook useDebounce para retrasar la búsqueda en la API.
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const searchMovies = async () => {
      if (debouncedSearchTerm.trim()) {
        const results = await PeliService.fetchPeliculas({ searchTerm: debouncedSearchTerm });
        setSearchResults(results);
      } else {
        setSearchResults([]);
      }
    };
    searchMovies();
  }, [debouncedSearchTerm]);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setResultsVisible(value.length > 0);
  };

  const handleBlur = () => {
    // Esconde los resultados con un pequeño retraso para permitir el clic.
    setTimeout(() => setResultsVisible(false), 200);
  };
  
  const handleFocus = () => {
    // Muestra los resultados si hay texto en el input.
    if (searchTerm.length > 0) {
      setResultsVisible(true);
    }
  };

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
    document.body.classList.toggle('open', !menuOpen);
  };
  
  const handleResultClick = () => {
    // Limpia el buscador al hacer clic en un resultado.
    setSearchTerm('');
    setSearchResults([]);
    setResultsVisible(false);
  };

  return (
    <>
      <div className="background"></div>
      <nav className="navbar">
        <img className="navbar-logo" src={logo} alt="Logo" />
        <div className="navbar-search-container">
          <input
            type="text"
            placeholder="Buscar película..."
            className="navbar-search"
            value={searchTerm}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFocus}
            autoComplete="off"
          />
          {/* Renderiza el componente de resultados de búsqueda */}
          <SearchResults 
            movies={searchResults} 
            isVisible={isResultsVisible} 
            onResultClick={handleResultClick}
          />
        </div>
        <button className="navbar-burger" onClick={toggleMenu}></button>
      </nav>
      <div className={`menu ${menuOpen ? 'open' : ''}`}>
        <a href="#inicio" onClick={toggleMenu}>Inicio</a>
        <a href="#populares" onClick={toggleMenu}>Populares</a>
        <a href="#calificadas" onClick={toggleMenu}>Mejores Calificadas</a>
        <a href="https://github.com/tu-repo" target="_blank" rel="noopener noreferrer" onClick={toggleMenu}>Mi Github</a>
      </div>
    </>
  );
}