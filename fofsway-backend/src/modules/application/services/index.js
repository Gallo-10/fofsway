const {
  CarrinhoRepository,
  PedidoRepository,
  LancheRepository,
  ProdutoRepository,
  FidelidadeRepository
} = require('../../infrastructure/repositories');

const { CarrinhoService } = require('./carrinho.service');
const { PedidoService } = require('./pedido.service');
const { LancheService } = require('./lanche.service');
const { ProdutoService } = require('./produto.service');
const { FidelidadeService } = require('./fidelidade.service');

function createServices() {
  const carrinhoRepository = new CarrinhoRepository();
  const pedidoRepository = new PedidoRepository();
  const lancheRepository = new LancheRepository();
  const produtoRepository = new ProdutoRepository();
  const fidelidadeRepository = new FidelidadeRepository();

  const carrinhoService = new CarrinhoService(carrinhoRepository, lancheRepository, produtoRepository);
  const lancheService = new LancheService(lancheRepository);
  const produtoService = new ProdutoService(produtoRepository);
  const fidelidadeService = new FidelidadeService(fidelidadeRepository);
  const pedidoService = new PedidoService(pedidoRepository, carrinhoRepository, fidelidadeService, fidelidadeRepository);

  return { carrinhoService, pedidoService, lancheService, produtoService, fidelidadeService };
}

const services = createServices();

module.exports = {
  carrinhoService: services.carrinhoService,
  pedidoService: services.pedidoService,
  lancheService: services.lancheService,
  produtoService: services.produtoService,
  fidelidadeService: services.fidelidadeService,
  createServices
};
