let projetos = [];
let proximoId = 1;

export function listar(usuarioId) {
  if (usuarioId !== undefined) {
    return projetos.filter(
      projeto => projeto.usuarioId === Number(usuarioId)
    );
  }

  return projetos;
}

export function buscarPorId(id) {
  return projetos.find(projeto => projeto.id === Number(id));
}

export function inserir(dados) {
  const projeto = {
    id: proximoId++,
    nome: dados.nome,
    descricao: dados.descricao ?? '',
    usuarioId: Number(dados.usuarioId)
  };

  projetos.push(projeto);
  return projeto;
}

export function atualizar(id, dados) {
  const projeto = buscarPorId(id);

  if (!projeto) return null;

  projeto.nome = dados.nome ?? projeto.nome;
  projeto.descricao = dados.descricao ?? projeto.descricao;
  projeto.usuarioId = dados.usuarioId !== undefined
    ? Number(dados.usuarioId)
    : projeto.usuarioId;

  return projeto;
}

export function remover(id) {
  const indice = projetos.findIndex(
    projeto => projeto.id === Number(id)
  );

  if (indice === -1) return false;

  projetos.splice(indice, 1);
  return true;
}
