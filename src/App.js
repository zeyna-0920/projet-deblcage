import React from 'react';
import MovieExplorer from './MovieExplorer'; // Assurez-vous que le nom du fichier correspond

function App() {
  return (
    <div className="App">
      {/* Vous pouvez ajouter un Header global ici si nécessaire */}
      <header style={{ backgroundColor: '#282c34', padding: '10px', color: 'white', textAlign: 'center' }}>
        <h2>Atelier Débogage React</h2>
      </header>

      <main>
        {/* Appel du composant que nous avons corrigé */}
        <MovieExplorer />
      </main>

      <footer style={{ textAlign: 'center', marginTop: '50px', color: '#888' }}>
        <p>© 2026 - Exercice de contrôle Frontend</p>
      </footer>
    </div>
  );
}

export default App;