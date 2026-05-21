class ICarrinhoRepository {
  obterPorUsuarioId(usuarioId) {
    throw new Error('Método não implementado');
  }

  criarCarrinho(usuarioId) {
    throw new Error('Método não implementado');
  }

  salvar(carrinho) {
    throw new Error('Método não implementado');
  }

  existe(usuarioId) {
    throw new Error('Método não implementado');
  }

  limpar(usuarioId) {
    throw new Error('Método não implementado');
  }
}

module.exports = { ICarrinhoRepository };