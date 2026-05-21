const { ICarrinhoRepository } = require('./carrinho.repository');
const { IPedidoRepository } = require('./pedido.repository');
const { ILancheRepository } = require('./lanche.repository');
const { IProdutoRepository } = require('./produto.repository');
const { IFidelidadeRepository } = require('./fidelidade.repository');

module.exports = {
  ICarrinhoRepository,
  IPedidoRepository,
  ILancheRepository,
  IProdutoRepository,
  IFidelidadeRepository
};