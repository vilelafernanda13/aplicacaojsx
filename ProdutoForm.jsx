// src/components/ProdutoForm.jsx
import React, { useState } from 'react';
// import './ProdutoForm.css'; // Crie o CSS correspondente

function ProdutoForm({ onProdutoAdicionado }) {
  const [formState, setFormState] = useState({
    nome: '',
    preco: '',
    descricao: '',
    imagem: 'https://via.placeholder.com/150?text=Novo+Produto' // Valor padrão
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Validação básica (opcional, mas recomendado)
    if (!formState.nome || !formState.preco || !formState.descricao) {
      alert("Por favor, preencha todos os campos obrigatórios (Nome, Preço e Descrição).");
      return;
    }
    
    // 2. Cria o novo objeto produto
    const novoProduto = {
      id: Date.now(), // ID único simples baseado no timestamp
      nome: formState.nome,
      preco: parseFloat(formState.preco), // Converte o preço para número
      descricao: formState.descricao,
      imagem: formState.imagem
    };

    // 3. Chama a função passada via props para adicionar ao state do componente pai
    onProdutoAdicionado(novoProduto);

    // 4. Limpa o formulário
    setFormState({
      nome: '',
      preco: '',
      descricao: '',
      imagem: 'https://via.placeholder.com/150?text=Novo+Produto'
    });
  };

  return (
    <form onSubmit={handleSubmit} className="produto-form">
      <h3>Adicionar Novo Produto</h3>

      <label>
        Nome do Produto (Obrigatório):
        <input 
          type="text" 
          name="nome" 
          value={formState.nome} 
          onChange={handleChange} 
          required 
        />
      </label>

      <label>
        Preço (Obrigatório):
        <input 
          type="number" 
          name="preco" 
          value={formState.preco} 
          onChange={handleChange} 
          step="0.01" 
          min="0.01" 
          required 
        />
      </label>

      <label>
        Descrição (Obrigatório):
        <textarea 
          name="descricao" 
          value={formState.descricao} 
          onChange={handleChange} 
          required 
        />
      </label>
      
      <label>
        URL da Imagem (Opcional):
        <input 
          type="url" 
          name="imagem" 
          value={formState.imagem} 
          onChange={handleChange} 
        />
      </label>

      <button type="submit">Cadastrar Produto</button>
    </form>
  );
}

export default ProdutoForm;