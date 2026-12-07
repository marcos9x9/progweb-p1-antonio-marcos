import * as Projeto from '../models/projetoModel.js';
import * as Usuario from '../models/usuarioModel.js';
import { erro } from '../utils/erro.js';

export function listar(usuarioId) {
  if (usuarioId !== undefined) {
    const id = Number(usuarioId);

    if (!Number.isInteger(id) || id <= 0) {
      throw erro(400, 'usuarioId inválido');
    }

    return Projeto.listar(id);
  }

  return Projeto.listar();
}

export function buscarPorId(id) {
  const projeto = Projeto.buscarPorId(id);

  if (!projeto) {
    throw erro(404, 'Projeto não encontrado');
  }

  return projeto;
}

export function criar(dados) {
  const { nome, usuarioId } = dados;

  if (!nome?.trim() || usuarioId === undefined || usuarioId === null) {
    throw erro(400, 'Nome e usuarioId são obrigatórios');
  }

  const idUsuario = Number(usuarioId);

  if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
    throw erro(400, 'usuarioId inválido');
  }

  if (!Usuario.buscarPorId(idUsuario)) {
    throw erro(422, 'Usuário informado não existe');
  }

  return Projeto.inserir({
    nome: nome.trim(),
    descricao: dados.descricao?.trim() ?? '',
    usuarioId: idUsuario
  });
}

export function atualizar(id, dados) {
  const projeto = buscarPorId(id);

  const nome = dados.nome ?? projeto.nome;
  const usuarioId = dados.usuarioId ?? projeto.usuarioId;

  if (!nome.trim()) {
    throw erro(400, 'Nome não pode ser vazio');
  }

  const idUsuario = Number(usuarioId);

  if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
    throw erro(400, 'usuarioId inválido');
  }

  if (!Usuario.buscarPorId(idUsuario)) {
    throw erro(422, 'Usuário informado não existe');
  }

  return Projeto.atualizar(id, {
    nome: nome.trim(),
    descricao: dados.descricao?.trim() ?? projeto.descricao,
    usuarioId: idUsuario
  });
}

export function remover(id) {
  buscarPorId(id);
  Projeto.remover(id);
}
