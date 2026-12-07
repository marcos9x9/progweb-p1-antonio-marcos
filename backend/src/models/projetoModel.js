import { db } from '../db.js';

const COLUNAS = `
  id,
  nome,
  descricao,
  usuario_id AS usuarioId
`;

export function listar(usuarioId) {
  if (usuarioId !== undefined) {
    return db.prepare(`
      SELECT ${COLUNAS}
      FROM projetos
      WHERE usuario_id = ?
      ORDER BY id
    `).all(Number(usuarioId));
  }

  return db.prepare(`
    SELECT ${COLUNAS}
    FROM projetos
    ORDER BY id
  `).all();
}

export function buscarPorId(id) {
  return db.prepare(`
    SELECT ${COLUNAS}
    FROM projetos
    WHERE id = ?
  `).get(Number(id));
}

export function inserir(dados) {
  const resultado = db.prepare(`
    INSERT INTO projetos (nome, descricao, usuario_id)
    VALUES (?, ?, ?)
  `).run(
    dados.nome,
    dados.descricao ?? '',
    Number(dados.usuarioId)
  );

  return buscarPorId(Number(resultado.lastInsertRowid));
}

export function atualizar(id, dados) {
  const resultado = db.prepare(`
    UPDATE projetos
    SET nome = ?, descricao = ?, usuario_id = ?
    WHERE id = ?
  `).run(
    dados.nome,
    dados.descricao,
    Number(dados.usuarioId),
    Number(id)
  );

  if (Number(resultado.changes) === 0) return null;

  return buscarPorId(id);
}

export function remover(id) {
  const resultado = db.prepare(`
    DELETE FROM projetos
    WHERE id = ?
  `).run(Number(id));

  return Number(resultado.changes) > 0;
}
