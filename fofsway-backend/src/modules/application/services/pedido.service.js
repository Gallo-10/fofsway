const { Pedido, ItemCarrinho } = require('../../domain/entities');
const { HttpException } = require('../../../core/exceptions/http.exception');
const { PedidoDTO } = require('../dto/pedido.dto');

class PedidoService {
  constructor(pedidoRepository, carrinhoRepository, fidelidadeService, fidelidadeRepository) {
    this.pedidoRepository = pedidoRepository;
    this.carrinhoRepository = carrinhoRepository;
    this.fidelidadeService = fidelidadeService;
    this.fidelidadeRepository = fidelidadeRepository;
  }

  listarPedidos() {
    try {
      const pedidos = this.pedidoRepository.listarTodos();
      return pedidos.map(p => PedidoDTO.fromEntity(p));
    } catch (erro) {
      throw new HttpException(erro.message, 400);
    }
  }

  enviarPedido(usuarioId, cliente, resgatarPontos = false) {
    if (!usuarioId) {
      throw new HttpException('Header x-usuario-id é obrigatório');
    }

    try {
      const carrinho = this.carrinhoRepository.obterPorUsuarioId(usuarioId);

      if (!carrinho || carrinho.getItens().length === 0) {
        throw new HttpException('Carrinho está vazio');
      }

      if (resgatarPontos) {
        this.fidelidadeService.resgatar(usuarioId);
      }

      const itens = carrinho.getItens().map(item => new ItemCarrinho({
        tipo: item.tipo,
        precoUnitario: item.precoUnitario,
        lancheId: item.lancheId,
        lancheNome: item.lancheNome,
        lanchePreco: item.lanchePreco,
        ingredientes: (item.ingredientes || []).map(i => ({ ...i })),
        quantidade: item.quantidade
      }));

      const pedido = new Pedido({
        cliente: cliente.trim(),
        itens,
        detalhes: resgatarPontos ? 'Pago com pontos de fidelidade' : null
      });

      this.pedidoRepository.salvar(pedido);
      this.carrinhoRepository.limpar(usuarioId);

      if (!resgatarPontos) {
        this.fidelidadeService.adicionarPontos(usuarioId, 1);
      }

      return PedidoDTO.fromEntity(pedido);
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }
      throw new HttpException(erro.message, 400);
    }
  }
}

module.exports = { PedidoService };
