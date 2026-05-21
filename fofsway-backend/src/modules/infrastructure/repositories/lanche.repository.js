const { ILancheRepository } = require('../../domain/repositories');
const { LancheData } = require('../datas/lanche.data');

class LancheRepository extends ILancheRepository {
  constructor() {
    super();
    this.lancheData = new LancheData();
  }

  listarTodos() {
    return this.lancheData.listarTodos();
  }

  buscarPorId(id) {
    return this.lancheData.buscarPorId(id);
  }
}

module.exports = { LancheRepository };