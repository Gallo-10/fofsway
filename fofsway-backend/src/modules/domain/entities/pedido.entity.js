const { randomUUID } = require('crypto');

class Pedido {
  constructor({ cliente, itens, detalhes }) {
    if (!cliente || cliente.trim() === '') {
      throw new Error('Cliente é obrigatório');
    }
    if (!itens || itens.length === 0) {
      throw new Error('Pedido deve ter ao menos um item');
    }

    this.id = randomUUID();
    this.cliente = cliente.trim();
    this.itens = itens;
    this.total = itens.reduce((sum, item) => sum + item.calcularSubtotal(), 0);
    this.data = new Date().toISOString();
    this.detalhes = detalhes || null;
  }
}

module.exports = { Pedido };