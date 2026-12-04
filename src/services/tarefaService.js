const { db } = require("../config/db");

async function listarTarefas() {
  const [linhas] = await db.query(
    "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id"
  );
  return linhas;
}

async function buscarTarefaPorId(id) {
  const [linhas] = await db.query(
    "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id WHERE tarefas.id = ?",
    [id]
  );
  return linhas[0];
}

function validarTarefa(dados) {
  if (!dados || !dados.titulo) return "O titulo e obrigatorio";
  if (!dados.prioridade) return "A prioridade e obrigatoria";
  if (!dados.status) return "O status e obrigatorio";
  return null;
}

async function criarTarefa(dados) {
  const [resultado] = await db.query(
    "INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES (?, ?, ?, ?)",
    [dados.titulo, dados.prioridade, dados.status, dados.categoria_id || null]
  );
  return await buscarTarefaPorId(resultado.insertId);
}

async function atualizarTarefa(id, dados) {
  const [resultado] = await db.query(
    "UPDATE tarefas SET titulo = ?, prioridade = ?, status = ?, categoria_id = ? WHERE id = ?",
    [dados.titulo, dados.prioridade, dados.status, dados.categoria_id || null, id]
  );
  if (resultado.affectedRows === 0) return null;
  return await buscarTarefaPorId(id);
}

async function atualizarParcialTarefa(id, dados) {
  const tarefa = await buscarTarefaPorId(id);
  if (!tarefa) return null;

  if (dados.titulo !== undefined) tarefa.titulo = dados.titulo;
  if (dados.prioridade !== undefined) tarefa.prioridade = dados.prioridade;
  if (dados.status !== undefined) tarefa.status = dados.status;
  if (dados.categoria_id !== undefined) tarefa.categoria_id = dados.categoria_id;

  const [resultado] = await db.query(
    "UPDATE tarefas SET titulo = ?, prioridade = ?, status = ?, categoria_id = ? WHERE id = ?",
    [tarefa.titulo, tarefa.prioridade, tarefa.status, tarefa.categoria_id, id]
  );

  if (resultado.affectedRows === 0) return null;
  return await buscarTarefaPorId(id);
}

async function deletarTarefa(id) {
  const [resultado] = await db.query("DELETE FROM tarefas WHERE id = ?", [id]);
  return resultado.affectedRows > 0;
}

module.exports = {
  validarTarefa,
  listarTarefas,
  buscarTarefaPorId,
  criarTarefa,
  atualizarTarefa,
  atualizarParcialTarefa,
  deletarTarefa,
};


