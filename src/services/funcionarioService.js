import { supabase } from './supabase';

export const funcionarioService = {
  async getAll() {
    const { data, error } = await supabase
      .from('funcionarios')
      .select('*, cidades(nome)')
      .order('nome', { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(funcionario) {
    const { data, error } = await supabase.from('funcionarios').insert([funcionario]).select();
    if (error) throw error;
    return data[0];
  },

  async update(id, funcionario) {
    const { data, error } = await supabase.from('funcionarios').update(funcionario).eq('id', id).select();
    if (error) throw error;
    return data[0];
  },

  async delete(id) {
    const { error } = await supabase.from('funcionarios').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
};