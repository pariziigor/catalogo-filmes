import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const FormInput = ({ label, name, value, onChange }) => (
  <div className="flex flex-col">
    <label className="mb-2 font-semibold text-gray-700">{label}:</label>
    <input 
      type="text" 
      name={name}
      value={value} 
      onChange={onChange} 
      className="p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

function Alterar() {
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

  const handleAltera = (e) => {
    e.preventDefault();
    api.put(`/filmes/${filme.id}`, filme)
      .then(() => navigate('/')) 
      .catch(error => {
        console.error("Erro ao alterar filme:", error);
        setMensagem('Erro ao alterar filme.');
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilme({ ...filme, [name]: value });
  };
  
  // 1. Etapa de Busca
  if (!filme) {
    return (
      <div>
        <h3 className="text-3xl font-bold mb-6 border-b pb-2">Alterar Filme</h3>
        
        <div className="space-y-4 max-w-sm">
          <FormInput label="Digite o ID do filme" name="idBusca" value={idBusca} onChange={(e) => setIdBusca(e.target.value)} />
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

  // 2. Etapa de Edição
  return (
    <div>
      <h3 className="text-3xl font-bold mb-6 border-b pb-2">Editando Filme: {filme.nome}</h3>
      <form onSubmit={handleAltera} className="space-y-6">
        <FormInput label="Nome" name="nome" value={filme.nome} onChange={handleChange} />
        <FormInput label="Gênero" name="genero" value={filme.genero} onChange={handleChange} />
        <FormInput label="Ano" name="ano" value={filme.ano} onChange={handleChange} />
        
        <div className="flex space-x-4 pt-4">
          <button type="submit" className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
            Altera 
          </button>
          <button type="button" onClick={() => navigate('/')} className="bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            Cancela 
          </button>
        </div>
        {mensagem && <p className="mt-4 text-red-500">{mensagem}</p>}
      </form>
    </div>
  );
}
export default Alterar;