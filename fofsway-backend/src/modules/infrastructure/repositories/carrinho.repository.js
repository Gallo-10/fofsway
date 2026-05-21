const { ICarrinhoRepository } = require('../../domain/repositories');
const { Carrinho } = require('../../domain/entities');

const carrinhos = new Map();

class CarrinhoRepository extends ICarrinhoRepository {
  obterPorUsuarioId(usuarioId) {
    return carrinhos.get(usuarioId);
  }

  criarCarrinho(usuarioId) {
    const carrinho = new Carrinho(usuarioId);
    carrinhos.set(usuarioId, carrinho);
    return carrinho;
  }

  salvar(carrinho) {
    carrinhos.set(carrinho.usuarioId, carrinho);
    return carrinho;
  }

  existe(usuarioId) {
    return carrinhos.has(usuarioId);
  }

  limpar(usuarioId) {
    if (carrinhos.has(usuarioId)) {
      carrinhos.get(usuarioId).limpar();
      return true;
    }
    return false;
  }
}

module.exports = { CarrinhoRepository };