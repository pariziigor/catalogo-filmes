import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function Apagar() {
  const [idBusca, setIdBusca] = useState('');
  const [filme, setFilme] = useState(null);
  const [mensagem, setMensagem] = useState('');
  const navigate = useNavigate();

  const handleBusca = () => {
    api.get(`/filmes/${idBusca}`)
      .then(response => {
        setFilme(response.data);
        setMensagem('');
      })
      .catch(error => {
        console.error("Filme não encontrado:", error);
        setMensagem('Filme não encontrado.');
        setFilme(null);
      });
  };

  const handleApaga = () => {
    api.delete(`/filmes/${filme.id}`)
      .then(() => navigate('/'))
      .catch(error => {
        console.error("Erro ao apagar filme:", error);
        setMensagem('Erro ao apagar filme.');
      });
  };

  if (!filme) {
    return (
      <div>
        <h3 className="text-3xl font-bold mb-6 border-b pb-2">Apagar Filme</h3>
        <div className="space-y-4 max-w-sm">
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Digite o ID do filme:</label>
            <input 
              type="text" 
              value={idBusca} 
              onChange={(e) => setIdBusca(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex space-x-4 pt-2">
            <button onClick={handleBusca} className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              Procura
            </button>
            <button onClick={() => navigate('/')} className="bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">
              Cancela
            </button>
          </div>
        </div>

        {mensagem && (
          <div className="mt-6 p-4 bg-red-100 text-red-700 rounded-lg">
            <p>{mensagem}</p>
            <button onClick={() => navigate('/')} className="mt-2 text-red-700 font-semibold hover:underline">
              Voltar para Início
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-3xl font-bold mb-6 border-b pb-2 text-red-700">Confirmar Exclusão</h3>
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-lg font-medium mb-4">Você tem certeza que deseja apagar o filme abaixo?</p>
        <div className="space-y-2">
          <p><strong className="font-semibold text-gray-700 mr-2">ID:</strong> {filme.id}</p>
          <p><strong className="font-semibold text-gray-700 mr-2">Nome:</strong> {filme.nome}</p>
          <p><strong className="font-semibold text-gray-700 mr-2">Gênero:</strong> {filme.genero}</p>
          <p><strong className="font-semibold text-gray-700 mr-2">Ano:</strong> {filme.ano}</p>
        </div>
      </div>
      
      <div className="flex space-x-4 mt-6">
        <button 
          onClick={handleApaga}
          className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
        >
          Confirmar Exclusão
        </button>
        <button 
          type="button" 
          onClick={() => navigate('/')}
          className="bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
        >
          Cancela
        </button>
      </div>
      {mensagem && <p className="mt-4 text-red-500">{mensagem}</p>}
    </div>
  );
}
export default Apagar;