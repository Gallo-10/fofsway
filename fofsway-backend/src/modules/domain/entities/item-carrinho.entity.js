const { randomUUID } = require('crypto');

class ItemCarrinho {
  constructor({ tipo, precoUnitario, lancheId, lancheNome, lanchePreco, ingredientes, quantidade }) {
    if (!tipo) throw new Error('tipo é obrigatório');
    if (precoUnitario == null || precoUnitario <= 0) throw new Error('precoUnitario deve ser maior que zero');
    if (quantidade == null || quantidade <= 0) throw new Error('quantidade deve ser maior que zero');

    this.id = randomUUID();
    this.tipo = tipo;
    this.precoUnitario = precoUnitario;
    this.lancheId = lancheId || null;
    this.lancheNome = lancheNome || null;
    this.lanchePreco = lanchePreco || null;
    this.ingredientes = ingredientes || [];
    this.quantidade = quantidade;
  }

  calcularSubtotal() {
    return this.precoUnitario * this.quantidade;
  }
}

module.exports = { ItemCarrinho };
