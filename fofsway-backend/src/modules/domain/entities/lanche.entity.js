class Lanche {
  constructor({ id, nome, preco, ingredientes, imagem }) {
    if (id == null) throw new Error('id é obrigatório');
    if (!nome) throw new Error('nome é obrigatório');
    if (preco == null) throw new Error('preco é obrigatório');

    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.ingredientes = ingredientes || [];
    this.imagem = imagem || null;
  }
}

module.exports = { Lanche };
