const { CarrinhoRepository } = require('./carrinho.repository');
const { PedidoRepository } = require('./pedido.repository');
const { LancheRepository } = require('./lanche.repository');
const { ProdutoRepository } = require('./produto.repository');
const { FidelidadeRepository } = require('./fidelidade.repository');

module.exports = {
  CarrinhoRepository,
  PedidoRepository,
  LancheRepository,
  ProdutoRepository,
  FidelidadeRepository
};
