class Fidelidade {
  constructor(usuarioId) {
    if (!usuarioId) throw new Error('usuarioId é obrigatório');
    this.usuarioId = usuarioId;
    this.pontos = 0;
    this.resgatados = 0;
  }

  adicionarPontos(qtd) { this.pontos += qtd; }

  podeResgatar() { return this.pontos >= 5; }

  resgatar() {
    if (!this.podeResgatar()) throw new Error('Pontos insuficientes para resgate');
    this.pontos -= 5;
    this.resgatados++;
  }

  faltamParaPremio() { return 5 - (this.pontos % 5); }
}
module.exports = { Fidelidade };
