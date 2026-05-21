class IProdutoRepository {
  listarTodos() {
    throw new Error('Método não implementado');
  }

  buscarPorId(id) {
    throw new Error('Método não implementado');
  }

  buscarPorCategoria(categoria) {
    throw new Error('Método não implementado');
  }
}

module.exports = { IProdutoRepository };