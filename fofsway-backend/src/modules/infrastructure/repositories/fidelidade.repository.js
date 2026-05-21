const { IFidelidadeRepository } = require('../../domain/repositories');
const { Fidelidade } = require('../../domain/entities/fidelidade.entity');

const fidelidades = new Map();

class FidelidadeRepository extends IFidelidadeRepository {
  obterPorUsuarioId(usuarioId) {
    if (!fidelidades.has(usuarioId)) {
      fidelidades.set(usuarioId, new Fidelidade(usuarioId));
    }
    return fidelidades.get(usuarioId);
  }

  salvar(fidelidade) {
    fidelidades.set(fidelidade.usuarioId, fidelidade);
    return fidelidade;
  }
}
module.exports = { FidelidadeRepository };
