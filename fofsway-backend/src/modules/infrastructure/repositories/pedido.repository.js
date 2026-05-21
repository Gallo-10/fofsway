const { IPedidoRepository } = require('../../domain/repositories');

const pedidos = [];

class PedidoRepository extends IPedidoRepository {
  listarTodos() {
    return [...pedidos];
  }

  buscarPorId(id) {
    return pedidos.find(p => p.id === id);
  }

  salvar(pedido) {
    pedidos.push(pedido);
    return pedido;
  }
}

module.exports = { PedidoRepository };