import * as projetoService from '../services/projetoService.js';

export function listar(req, res) {
  res.json(projetoService.listar(req.query.usuarioId));
}

export function buscarPorId(req, res) {
  res.json(projetoService.buscarPorId(req.params.id));
}

export function criar(req, res) {
  const projeto = projetoService.criar(req.body);
  res.status(201).json(projeto);
}

export function atualizar(req, res) {
  res.json(projetoService.atualizar(req.params.id, req.body));
}

export function remover(req, res) {
  projetoService.remover(req.params.id);
  res.status(204).end();
}
