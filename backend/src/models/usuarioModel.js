let usuarios = [];
let proximoId = 1;

export function listar() {
  return usuarios;
}

export function buscarPorId(id) {
  return usuarios.find(usuario => usuario.id === Number(id));
}

export function buscarPorEmail(email) {
  return usuarios.find(
    usuario => usuario.email.toLowerCase() === email.toLowerCase()
  );
}

export function inserir(dados) {
  const usuario = {
    id: proximoId++,
    nome: dados.nome,
    email: dados.email
  };

  usuarios.push(usuario);
  return usuario;
}

export function atualizar(id, dados) {
  const usuario = buscarPorId(id);

  if (!usuario) return null;

  usuario.nome = dados.nome ?? usuario.nome;
  usuario.email = dados.email ?? usuario.email;

  return usuario;
}

export function remover(id) {
  const indice = usuarios.findIndex(
    usuario => usuario.id === Number(id)
  );

  if (indice === -1) return false;

  usuarios.splice(indice, 1);
  return true;
}
