const { Produto } = require('../../domain/entities');
const { HttpException } = require('../../../core/exceptions/http.exception');
const { ProdutoDTO } = require('../dto/produto.dto');

class ProdutoService {
  constructor(produtoRepository) {
    this.produtoRepository = produtoRepository;
  }

  listarProdutos() {
    try {
      const data = this.produtoRepository.listarTodos();
      return {
        obrigatorios: data.obrigatorios.map(p => ProdutoDTO.fromEntity(new Produto(p))),
        adicionais: data.adicionais.map(p => ProdutoDTO.fromEntity(new Produto(p))),
        temperos: data.temperos.map(p => ProdutoDTO.fromEntity(new Produto(p)))
      };
    } catch (erro) {
      throw new HttpException(erro.message, 400);
    }
  }

  buscarProduto(id) {
    try {
      const data = this.produtoRepository.buscarPorId(id);
      if (!data) {
        throw new HttpException('Produto não encontrado', 404);
      }
      return ProdutoDTO.fromEntity(new Produto(data));
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }
      throw new HttpException(erro.message, 400);
    }
  }
}

module.exports = { ProdutoService };
