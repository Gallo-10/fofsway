const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../../../../data');

function lerArquivo(nomeArquivo) {
  const conteudo = fs.readFileSync(path.join(dataPath, nomeArquivo), 'utf8');
  return JSON.parse(conteudo);
}

class ProdutoData {
  listarTodos() {
    return lerArquivo('produtos.json');
  }

  buscarPorId(id) {
    const produtos = this.listarTodos();
    const todosProdutos = [
      ...produtos.obrigatorios,
      ...produtos.adicionais,
      ...produtos.temperos
    ];
    return todosProdutos.find(p => p.id === parseInt(id, 10));
  }

  buscarPorCategoria(categoria) {
    const produtos = this.listarTodos();
    return produtos[categoria] || [];
  }
}

module.exports = { ProdutoData };
