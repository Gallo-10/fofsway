class FidelidadeDTO {
  constructor({ usuarioId, pontos, resgatados, faltamParaPremio }) {
    this.usuarioId = usuarioId;
    this.pontos = pontos;
    this.resgatados = resgatados;
    this.faltamParaPremio = faltamParaPremio;
  }

  static fromEntity(fidelidade) {
    return new FidelidadeDTO({
      usuarioId: fidelidade.usuarioId,
      pontos: fidelidade.pontos,
      resgatados: fidelidade.resgatados,
      faltamParaPremio: fidelidade.faltamParaPremio()
    });
  }
}
module.exports = { FidelidadeDTO };
