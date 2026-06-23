import React, { useState, useEffect } from 'react';
import { servicoService } from '../services/api';

export default function Servicos() {
  const [servicos, setServicos] = useState([]);
  const [descricao, setDescricao] = useState('');
  const [status, setStatus] = useState('pendente');

  useEffect(() => { carregarServicos(); }, []);

  const carregarServicos = async () => {
    try {
      const response = await servicoService.listar();
      setServicos(response.data || []);
    } catch (error) { console.error("Erro ao buscar serviços", error); }
  };

  const cadastrar = async () => {
    if (!descricao) return alert("Preencha a descrição do serviço!");
    try {
      await servicoService.criar({ descricao, status });
      setDescricao(''); setStatus('pendente');
      carregarServicos();
    } catch (error) { console.error("Erro ao cadastrar", error); }
  };

  return (
    <div>
      <h2>Gestão de Serviços</h2>
      <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
        <h3>Nova Ordem de Serviço</h3>
        <input type="text" placeholder="Descrição do Serviço" value={descricao} onChange={(e) => setDescricao(e.target.value)} style={{ marginRight: '10px', width: '250px' }} />
        
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ marginRight: '10px', padding: '5px' }}>
          <option value="pendente">Pendente</option>
          <option value="em andamento">Em Andamento</option>
          <option value="concluido">Concluído</option>
        </select>

        <button onClick={cadastrar}>Cadastrar</button>
      </div>
      <h3>Serviços Cadastrados</h3>
      <ul>
        {servicos.map(serv => (
          <li key={serv.id}><strong>{serv.descricao}</strong> - Status: <span style={{ italic: 'true' }}>{serv.status}</span></li>
        ))}
      </ul>
    </div>
  );
}