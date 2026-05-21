class ProdutoDTO {
  constructor({ id, nome, preco, categoria }) {
    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.categoria = categoria;
  }

  static fromEntity(produto) {
    return new ProdutoDTO({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      categoria: produto.categoria
    });
  }
}

module.exports = { ProdutoDTO };
