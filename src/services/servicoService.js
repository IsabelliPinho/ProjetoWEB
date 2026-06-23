import { supabase } from './supabase';

export const servicoService = {
  async getAll() {
    const { data, error } = await supabase
      .from('servicos')
      .select('*, cidades(nome), funcionarios(nome)')
      .order('data_inicio', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getEquipamentosDoServico(servicoId) {
    const { data, error } = await supabase
      .from('servico_equipamento')
      .select('equipamento_id')
      .eq('servico_id', servicoId);
    if (error) throw error;
    return data.map(item => item.equipamento_id);
  },

  async create(servico, equipamentoIds) {
    const { data, error } = await supabase.from('servicos').insert([servico]).select();
    if (error) throw error;
    const novoServico = data[0];

    if (equipamentoIds && equipamentoIds.length > 0) {
      const vinculos = equipamentoIds.map(id => ({
        servico_id: novoServico.id,
        equipamento_id: id
      }));
      const { error: errorRel } = await supabase.from('servico_equipamento').insert(vinculos);
      if (errorRel) throw errorRel;
    }
    return novoServico;
  },

  async update(id, servico, equipamentoIds) {
    const { data, error } = await supabase.from('servicos').update(servico).eq('id', id).select();
    if (error) throw error;

    const { error: errorDel } = await supabase.from('servico_equipamento').delete().eq('servico_id', id);
    if (errorDel) throw errorDel;

    if (equipamentoIds && equipamentoIds.length > 0) {
      const vinculos = equipamentoIds.map(eqId => ({
        servico_id: id,
        equipamento_id: eqId
      }));
      const { error: errorIns } = await supabase.from('servico_equipamento').insert(vinculos);
      if (errorIns) throw errorIns;
    }
    return data[0];
  },

  async delete(id) {
    const { error } = await supabase.from('servicos').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
};