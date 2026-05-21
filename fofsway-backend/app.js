const express = require('express');
const cors = require('cors');

const lancheRoutes = require('./src/modules/presentation/routes/lanche.route');
const produtoRoutes = require('./src/modules/presentation/routes/produto.route');
const carrinhoRoutes = require('./src/modules/presentation/routes/carrinho.route');
const pedidoRoutes = require('./src/modules/presentation/routes/pedido.route');
const fidelidadeRoutes = require('./src/modules/presentation/routes/fidelidade.route');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/lanches', lancheRoutes);
app.use('/produtos', produtoRoutes);
app.use('/carrinho', carrinhoRoutes);
app.use('/pedidos', pedidoRoutes);
app.use('/', fidelidadeRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API Fofsway Backend' });
});

app.use((req, res) => {
  res.status(404).json({ sucesso: false, mensagem: 'Rota não encontrada' });
});

module.exports = app;