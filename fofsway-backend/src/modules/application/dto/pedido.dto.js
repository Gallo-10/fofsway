class PedidoDTO {
  constructor({ id, cliente, itens, total, data, detalhes }) {
    this.id = id;
    this.cliente = cliente;
    this.itens = itens || [];
    this.total = total;
    this.data = data;
    this.detalhes = detalhes || null;
  }

  static fromEntity(pedido) {
    const { ItemCarrinhoDTO } = require('./item-carrinho.dto');

    return new PedidoDTO({
      id: pedido.id,
      cliente: pedido.cliente,
      itens: pedido.itens.map(item => ItemCarrinhoDTO.fromEntity(item)),
      total: pedido.total,
      data: pedido.data,
      detalhes: pedido.detalhes
    });
  }
}

module.exports = { PedidoDTO };
