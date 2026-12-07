import { db } from '../db.js';

export function listar() {
  return db.prepare(`
    SELECT id, nome, email
    FROM usuarios
    ORDER BY id
  `).all();
}

export function buscarPorId(id) {
  return db.prepare(`
    SELECT id, nome, email
    FROM usuarios
    WHERE id = ?
  `).get(Number(id));
}

export function buscarPorEmail(email) {
  return db.prepare(`
    SELECT id, nome, email
    FROM usuarios
    WHERE email = ? COLLATE NOCASE
  `).get(email);
}

export function inserir(dados) {
  const resultado = db.prepare(`
    INSERT INTO usuarios (nome, email)
    VALUES (?, ?)
  `).run(dados.nome, dados.email);

  return buscarPorId(Number(resultado.lastInsertRowid));
}

export function atualizar(id, dados) {
  const resultado = db.prepare(`
    UPDATE usuarios
    SET nome = ?, email = ?
    WHERE id = ?
  `).run(dados.nome, dados.email, Number(id));

  if (Number(resultado.changes) === 0) return null;

  return buscarPorId(id);
}

export function remover(id) {
  const resultado = db.prepare(`
    DELETE FROM usuarios
    WHERE id = ?
  `).run(Number(id));

  return Number(resultado.changes) > 0;
}
