// src/PeliService.js

const API_BASE_URL = 'http://localhost:3001/peliculas';

const PeliService = {
  fetchPeliculas: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters);
      const url = `${API_BASE_URL}?${params.toString()}`;
      
      const response = await fetch(url);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error en la respuesta del servidor');
      }

      const peliculas = await response.json();
      
      return peliculas;
      
    } catch (error) {
      console.error("Error al obtener las películas:", error);
      return [];
    }
  }
};

export default PeliService;