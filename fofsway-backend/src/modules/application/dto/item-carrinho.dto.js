class ItemCarrinhoDTO {
  constructor({ id, tipo, quantidade, subtotal, lancheId, lancheNome, lanchePreco, ingredientes }) {
    this.id = id;
    this.tipo = tipo;
    this.quantidade = quantidade;
    this.subtotal = subtotal;

    if (tipo === 'Lanche') {
      this.lancheId = lancheId;
      this.lancheNome = lancheNome;
      this.lanchePreco = lanchePreco;
    } else if (tipo === 'Montagem') {
      this.ingredientes = ingredientes || [];
    }
  }

  static fromEntity(item) {
    if (!item) return null;

    return new ItemCarrinhoDTO({
      id: item.id,
      tipo: item.tipo,
      quantidade: item.quantidade,
      subtotal: item.calcularSubtotal(),
      lancheId: item.lancheId,
      lancheNome: item.lancheNome,
      lanchePreco: item.lanchePreco,
      ingredientes: item.ingredientes
    });
  }
}

module.exports = { ItemCarrinhoDTO };
