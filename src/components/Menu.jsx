import React from 'react';

export default function Menu({ setPagina }) {
  return (
    <nav style={{ display: 'flex', gap: '15px', padding: '10px 0' }}>
      <button 
        onClick={() => setPagina('inicio')} 
        style={{ padding: '8px 12px', cursor: 'pointer' }}
      >
        Início
      </button>
      
      <button 
        onClick={() => setPagina('equipamentos')} 
        style={{ padding: '8px 12px', cursor: 'pointer' }}
      >
        Equipamentos
      </button>

      <button 
        onClick={() => setPagina('cidades')} 
        style={{ padding: '8px 12px', cursor: 'pointer' }}
      >
        Cidades
      </button>

      <button 
        onClick={() => setPagina('funcionarios')} 
        style={{ padding: '8px 12px', cursor: 'pointer' }}
      >
        Funcionários
      </button>

      <button 
        onClick={() => setPagina('servicos')} 
        style={{ padding: '8px 12px', cursor: 'pointer' }}
      >
        Serviços
      </button>
    </nav>
  );
}