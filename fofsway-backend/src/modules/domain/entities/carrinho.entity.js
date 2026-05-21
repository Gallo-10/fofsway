class Carrinho {
  constructor(usuarioId) {
    if (!usuarioId) throw new Error('usuarioId é obrigatório');

    this.usuarioId = usuarioId;
    this.itens = [];
  }

  adicionarItem(item) {
    this.itens.push(item);
  }

  limpar() {
    this.itens = [];
  }

  calcularTotal() {
    return this.itens.reduce((sum, item) => sum + item.calcularSubtotal(), 0);
  }

  getItens() {
    return [...this.itens];
  }
}

module.exports = { Carrinho };