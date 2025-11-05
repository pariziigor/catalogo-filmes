import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

function Ler() {
  const { id } = useParams();
  const [filme, setFilme] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/filmes/${id}`)
      .then(response => setFilme(response.data))
      .catch(error => console.error("Erro ao buscar filme:", error));
  }, [id]);

  if (!filme) return <div className="text-center p-10">Carregando...</div>;

  return (
    <div>
      <h3 className="text-3xl font-bold mb-6 border-b pb-2">Detalhes do Filme</h3>
      
      <div className="space-y-3 text-lg">
        <p><strong className="font-semibold text-gray-700 mr-2">ID:</strong> {filme.id}</p>
        <p><strong className="font-semibold text-gray-700 mr-2">Nome:</strong> {filme.nome}</p>
        <p><strong className="font-semibold text-gray-700 mr-2">Gênero:</strong> {filme.genero}</p>
        <p><strong className="font-semibold text-gray-700 mr-2">Ano:</strong> {filme.ano}</p>
      </div>
      
      <div className="mt-8">
        <button 
          onClick={() => navigate('/')}
          className="bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
        >
          CANCELAR
        </button>
      </div>
    </div>
  );
}
export default Ler;