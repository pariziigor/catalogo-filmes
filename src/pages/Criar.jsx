import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const FormInput = ({ label, value, onChange }) => (
  <div className="flex flex-col">
    <label className="mb-2 font-semibold text-gray-700">{label}:</label>
    <input 
      type="text" 
      value={value} 
      onChange={onChange} 
      className="p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

function Criar() {
  const [nome, setNome] = useState('');
  const [genero, setGenero] = useState('');
  const [ano, setAno] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post('/filmes', { nome, genero, ano })
      .then(() => navigate('/')) 
      .catch(error => console.error("Erro ao criar filme:", error));
  };

  return (
    <div>
      <h3 className="text-3xl font-bold mb-6 border-b pb-2">Criar Novo Filme</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormInput label="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        <FormInput label="Gênero" value={genero} onChange={(e) => setGenero(e.target.value)} />
        <FormInput label="Ano" value={ano} onChange={(e) => setAno(e.target.value)} />
        
        <div className="flex space-x-4 pt-4">
          <button 
            type="submit"
            className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Criar
          </button>
          
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
export default Criar;