class LancheDTO {
  constructor({ id, nome, preco, ingredientes, imagem }) {
    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.ingredientes = ingredientes;
    this.imagem = imagem;
  }

  static fromEntity(lanche) {
    return new LancheDTO({
      id: lanche.id,
      nome: lanche.nome,
      preco: lanche.preco,
      ingredientes: lanche.ingredientes,
      imagem: lanche.imagem
    });
  }
}

module.exports = { LancheDTO };
