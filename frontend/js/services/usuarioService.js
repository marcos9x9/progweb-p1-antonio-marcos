
import { api } from '../api.js';

export const usuarioService = {
  listar: () => api.get('/usuarios'),
  criar: (dados) => api.post('/usuarios', dados),
  atualizar: (id, dados) => api.put(`/usuarios/${id}`, dados),
  remover: (id) => api.delete(`/usuarios/${id}`),
};
