import React, { useState } from 'react';
import MovieCard from './MovieCard';

const MovieExplorer = () => {
  // Liste initiale des films
  const [movies] = useState([
    { id: 1, title: "Inception", year: 2010 },
    { id: 2, title: "Interstellar", year: 2014 },
    { id: 3, title: "The Dark Knight", year: 2008 },
    { id: 4, title: "Tenet", year: 2020 },
    { id: 5, title: "Dunkerque", year: 2017 }
  ]);

  // État pour la barre de recherche
  const [searchTerm, setSearchTerm] = useState("");

  // Filtrage dynamique des films selon la recherche
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#2c3e50' }}>Catalogue de Films</h2>

      {/* Barre de Recherche */}
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '12px',
            width: '100%',
            maxWidth: '400px',
            borderRadius: '25px',
            border: '2px solid #00d1b2',
            outline: 'none',
            fontSize: '1rem'
          }}
        />
      </div>

      {/* Liste des films */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              title={movie.title} 
              year={movie.year} 
            />
          ))
        ) : (
          <p style={{ color: '#e74c3c', fontWeight: 'bold' }}>
            Aucun film trouvé pour "{searchTerm}"
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieExplorer;