import React from 'react';

const MovieCard = ({ title, year }) => {
  return (
    <div style={{ 
      border: '1px solid #00d1b2', 
      borderRadius: '8px', 
      padding: '15px', 
      margin: '10px', 
      backgroundColor: '#fff',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      width: '220px'
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#333', fontSize: '1.2rem' }}>{title}</h3>
      <p style={{ margin: 0, color: '#666' }}>Année : <strong>{year}</strong></p>
    </div>
  );
};

export default MovieCard;