class CarrinhoDTO {
  constructor({ usuarioId, itens, total }) {
    this.usuarioId = usuarioId;
    this.itens = itens || [];
    this.total = total;
  }

  static fromEntity(carrinho) {
    const { ItemCarrinhoDTO } = require('./item-carrinho.dto');

    return new CarrinhoDTO({
      usuarioId: carrinho.usuarioId,
      itens: carrinho.getItens().map(item => ItemCarrinhoDTO.fromEntity(item)),
      total: carrinho.calcularTotal()
    });
  }
}

module.exports = { CarrinhoDTO };
