import * as Usuario from '../models/usuarioModel.js';
import * as Projeto from '../models/projetoModel.js';
import { erro } from '../utils/erro.js';

export function listar() {
  return Usuario.listar();
}

export function buscarPorId(id) {
  const usuario = Usuario.buscarPorId(id);

  if (!usuario) {
    throw erro(404, 'Usuário não encontrado');
  }

  return usuario;
}

export function criar(dados) {
  const { nome, email } = dados;

  if (!nome?.trim() || !email?.trim()) {
    throw erro(400, 'Nome e e-mail são obrigatórios');
  }

  if (Usuario.buscarPorEmail(email.trim())) {
    throw erro(409, 'E-mail já cadastrado');
  }

  return Usuario.inserir({
    nome: nome.trim(),
    email: email.trim()
  });
}

export function atualizar(id, dados) {
  const usuario = buscarPorId(id);
  const nome = dados.nome ?? usuario.nome;
  const email = dados.email ?? usuario.email;

  if (!nome.trim() || !email.trim()) {
    throw erro(400, 'Nome e e-mail não podem ser vazios');
  }

  const existente = Usuario.buscarPorEmail(email.trim());

  if (existente && existente.id !== Number(id)) {
    throw erro(409, 'E-mail já cadastrado');
  }

  return Usuario.atualizar(id, {
    nome: nome.trim(),
    email: email.trim()
  });
}

export function remover(id) {
  buscarPorId(id);

  if (Projeto.listar(Number(id)).length > 0) {
    throw erro(409, 'Usuário possui projetos. Remova os projetos primeiro.');
  }

  Usuario.remover(id);
}
