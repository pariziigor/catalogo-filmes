// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Inicio from './pages/inicio';
import Ler from './pages/Ler';
import Criar from './pages/criar';
import Alterar from './pages/Alterar';
import Apagar from './pages/Apagar';

function Header() {
  return (
    <header className="bg-white text-black shadow-md border border-gray-200">
      <nav className="container mx-auto p-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">CATÁLOGO DE FILMES</h2>
        
        <ul className="flex space-x-4">
          <li><Link to="/" className="font-medium p-2 rounded-md hover:bg-black hover:text-white transition-colors">INÍCIO</Link></li>
          <li><Link to="/criar" className="font-medium p-2 rounded-md hover:bg-black hover:text-white transition-colors">CRIAR</Link></li>
          <li><Link to="/alterar" className="font-medium p-2 rounded-md hover:bg-black hover:text-white transition-colors">ALTERAR</Link></li>
          <li><Link to="/apagar" className="font-medium p-2 rounded-md hover:bg-black hover:text-white transition-colors">APAGAR</Link></li>
        </ul>
      </nav>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900 text-gray-100">
        <Header />
        <main>
          <div className="container mx-auto p-6 mt-8 max-w-4xl bg-white text-gray-900 rounded-lg shadow-xl">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/ler/:id" element={<Ler />} />
              <Route path="/criar" element={<Criar />} />
              <Route path="/alterar" element={<Alterar />} />
              <Route path="/apagar" element={<Apagar />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;