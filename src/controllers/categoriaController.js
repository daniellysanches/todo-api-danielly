const categoriaService = require("../services/categoriaService");

async function listar(req, res, next) {
  try {
    const categorias = await categoriaService.listarCategorias();
    res.status(200).json(categorias);
  } catch (err) {
    next(err);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const categoria = await categoriaService.buscarCategoriaPorId(req.params.id);
    if (!categoria) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(200).json(categoria);
  } catch (err) {
    next(err);
  }
}

async function criar(req, res, next) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      return res.status(400).json({ erro });
    }
    const novaCategoria = await categoriaService.criarCategoria(req.body);
    res.status(201).json(novaCategoria);
  } catch (err) {
    next(err);
  }
}

async function atualizar(req, res, next) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      return res.status(400).json({ erro });
    }
    const categoriaAtualizada = await categoriaService.atualizarCategoria(
      req.params.id,
      req.body
    );
    if (!categoriaAtualizada) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(200).json(categoriaAtualizada);
  } catch (err) {
    next(err);
  }
}

async function deletar(req, res, next) {
  try {
    const apagou = await categoriaService.deletarCategoria(req.params.id);
    if (!apagou) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};

