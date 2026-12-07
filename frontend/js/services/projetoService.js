
import { api } from '../api.js';

export const projetoService = {
  listar(usuarioId = '') {
    const caminho = usuarioId
      ? `/projetos?usuarioId=${encodeURIComponent(usuarioId)}`
      : '/projetos';

    return api.get(caminho);
  },

  criar: (dados) => api.post('/projetos', dados),
  atualizar: (id, dados) => api.put(`/projetos/${id}`, dados),
  remover: (id) => api.delete(`/projetos/${id}`),
};
