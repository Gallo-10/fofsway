const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../../../../data');

function lerArquivo(nomeArquivo) {
  const conteudo = fs.readFileSync(path.join(dataPath, nomeArquivo), 'utf8');
  return JSON.parse(conteudo);
}

class LancheData {
  listarTodos() {
    return lerArquivo('lanches.json');
  }

  buscarPorId(id) {
    const lanches = this.listarTodos();
    return lanches.find(l => l.id === parseInt(id, 10));
  }
}

module.exports = { LancheData };
