// src/pages/Catalogo.jsx
import React, { useState, useEffect } from 'react';
import ProdutoCard from '../components/ProdutoCard';
import ProdutoForm from '../components/ProdutoForm';
import { mockProdutos } from '../mockData'; // Importa os dados mockados
// import './Catalogo.css'; // Crie o CSS para o layout da página

function Catalogo() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Requisito 5: Simulação de API com useEffect
  useEffect(() => {
    // Simula um delay de rede de 2 segundos para buscar os dados
    const timer = setTimeout(() => {
      setProdutos(mockProdutos); // Carrega os dados mockados
      setCarregando(false);      // Remove a mensagem de carregamento
    }, 2000); 

    // Função de cleanup (boas práticas, embora não estritamente necessário aqui)
    return () => clearTimeout(timer);
  }, []); // O array vazio [] garante que o useEffect rode APENAS na montagem do componente

  // Função para adicionar um novo produto (passada como prop para ProdutoForm)
  const adicionarProduto = (novoProduto) => {
    // Adiciona o novo produto ao início da lista (ou ao final, como preferir)
    setProdutos([novoProduto, ...produtos]); 
  };

  return (
    <div className="catalogo-container">
      <h1>Catálogo de Produtos</h1>
      
      {/* Formulário de Cadastro */}
      <ProdutoForm onProdutoAdicionado={adicionarProduto} />
      
      <hr />

      <h2>Lista de Produtos</h2>
      
      {/* Requisito 5: Exibe o "carregando..." */}
      {carregando ? (
        <p className="mensagem-carregando">🚀 Carregando produtos...</p>
      ) : produtos.length === 0 ? (
        <p>Nenhum produto cadastrado. Adicione um novo item!</p>
      ) : (
        // Requisito 3: Renderização Dinâmica com .map()
        <div className="produtos-grid">
          {produtos.map(produto => (
            <ProdutoCard 
              key={produto.id} 
              produto={produto} // Passa o objeto produto completo via props
            />
          ))}
        </div>
      )}
      
    </div>
  );
}

export default Catalogo;