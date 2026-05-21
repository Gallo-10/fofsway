class MontagemLanche {
  constructor({ ingredientes, quantidade }) {
    this.ingredientes = ingredientes;
    this.quantidade = quantidade;
  }

  validar(obrigatorios) {
    const erros = [];

    if (this.quantidade <= 0) {
      erros.push('Quantidade deve ser maior que zero');
    }

    if (!this.ingredientes || this.ingredientes.length === 0) {
      erros.push('Ingredientes são obrigatórios');
      return { valido: false, erros };
    }

    const grupos = {};
    for (const p of obrigatorios) {
      if (!grupos[p.categoria]) grupos[p.categoria] = [];
      grupos[p.categoria].push(p.nome);
    }

    const nomesEnviados = this.ingredientes.map(ing => ing.nome);

    for (const [categoria, nomes] of Object.entries(grupos)) {
      const selecionados = nomes.filter(nome => nomesEnviados.includes(nome));
      if (selecionados.length === 0) {
        erros.push(`Selecione um item em "${categoria}"`);
      }
      if (selecionados.length > 1) {
        erros.push(`Selecione apenas um item em "${categoria}"`);
      }
    }

    return {
      valido: erros.length === 0,
      erros
    };
  }
}

module.exports = { MontagemLanche };
