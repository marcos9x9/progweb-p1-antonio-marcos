import * as usuarioService from '../services/usuarioService.js';

export function listar(req, res) {
  res.json(usuarioService.listar());
}

export function buscarPorId(req, res) {
  res.json(usuarioService.buscarPorId(req.params.id));
}

export function criar(req, res) {
  const usuario = usuarioService.criar(req.body);
  res.status(201).json(usuario);
}

export function atualizar(req, res) {
  res.json(usuarioService.atualizar(req.params.id, req.body));
}

export function remover(req, res) {
  usuarioService.remover(req.params.id);
  res.status(204).end();
}
