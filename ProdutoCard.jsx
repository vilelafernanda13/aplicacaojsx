// src/components/ProdutoCard.jsx
import React from 'react';
import './ProdutoCard.css'; // Crie o CSS correspondente

function ProdutoCard({ produto }) {
  // A prop 'produto' é um objeto: { nome, preco, imagem, descricao }

  return (
    <div className="produto-card">
      <img src={produto.imagem} alt={produto.nome} className="produto-imagem" />
      <div className="produto-info">
        <h3>{produto.nome}</h3>
        <p className="produto-preco">
          R$ {produto.preco.toFixed(2).replace('.', ',')}
        </p>
        <p className="produto-descricao">{produto.descricao}</p>
      </div>
    </div>
  );
}

export default ProdutoCard;