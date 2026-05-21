const { IProdutoRepository } = require('../../domain/repositories');
const { ProdutoData } = require('../datas/produto.data');

class ProdutoRepository extends IProdutoRepository {
  constructor() {
    super();
    this.produtoData = new ProdutoData();
  }

  listarTodos() {
    return this.produtoData.listarTodos();
  }

  buscarPorId(id) {
    return this.produtoData.buscarPorId(id);
  }

  buscarPorCategoria(categoria) {
    return this.produtoData.buscarPorCategoria(categoria);
  }
}

module.exports = { ProdutoRepository };