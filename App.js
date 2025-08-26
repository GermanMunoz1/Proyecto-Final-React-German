import React from 'react';
import Perfil from './components/Perfil';
import PersonajeFavorito from './components/PersonajeFavorito';
import Contactos from './components/Contactos';

function App() {
  return (
    <div className="container">
      <h1>Proyecto Final de React German Muñoz Castro</h1>
      <Perfil />
      <PersonajeFavorito />
      <Contactos />
    </div>
  );
}

export default App;