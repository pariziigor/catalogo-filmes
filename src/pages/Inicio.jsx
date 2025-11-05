// src/pages/Inicio.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function Inicio() {
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    api.get('/filmes')
      .then(response => setFilmes(response.data))
      .catch(error => console.error("Erro ao buscar filmes:", error));
  }, []);

  return (
    <div>
      <h3 className="text-3xl font-bold mb-6 border-b pb-2">Filmes Cadastrados</h3>
      <div className="space-y-4">
        {filmes.map(filme => (
          <Link 
            key={filme.id} 
            to={`/ler/${filme.id}`}
            className="block p-4 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 hover:shadow-md transition-all"
          >
            <p className="text-sm text-gray-500">Id: {filme.id}</p>
            <p className="text-xl font-semibold text-blue-700">{filme.nome}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
export default Inicio;