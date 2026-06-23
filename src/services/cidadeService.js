import { supabase } from './supabase';

export const cidadeService = {
  async getAll() {
    const { data, error } = await supabase
      .from('cidades')
      .select('*')
      .order('nome', { ascending: true });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('cidades')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(cidade) {
    const { data, error } = await supabase
      .from('cidades')
      .insert([cidade])
      .select();
    if (error) throw error;
    return data[0];
  },

  async update(id, cidade) {
    const { data, error } = await supabase
      .from('cidades')
      .update(cidade)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data[0];
  },

  async delete(id) {
    const { error } = await supabase
      .from('cidades')
      .delete()
      .eq('id', id);
    if (error) throw error;
    return true;
  }
};