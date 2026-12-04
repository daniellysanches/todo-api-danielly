const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");
const categoriaRoutes = require("./categoriaRoutes"); // <-- Adicione aqui em cima

const router = express.Router();

router.use("/tarefas", tarefaRoutes);
router.use("/categorias", categoriaRoutes); // <-- Adicione no lugar do comentário do Sprint 2

module.exports = router;
