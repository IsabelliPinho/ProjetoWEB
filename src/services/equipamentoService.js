import { supabase } from './supabase';

export const equipamentoService = {
  async getAll() {
    const { data, error } = await supabase
      .from('equipamentos')
      .select('*, cidades(nome)')
      .order('nome', { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(equipamento) {
    const { data, error } = await supabase.from('equipamentos').insert([equipamento]).select();
    if (error) throw error;
    return data[0];
  },

  async update(id, equipamento) {
    const { data, error } = await supabase.from('equipamentos').update(equipamento).eq('id', id).select();
    if (error) throw error;
    return data[0];
  },

  async delete(id) {
    const { error } = await supabase.from('equipamentos').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
};