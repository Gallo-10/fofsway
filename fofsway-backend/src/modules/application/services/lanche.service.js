const { Lanche } = require('../../domain/entities');
const { HttpException } = require('../../../core/exceptions/http.exception');
const { LancheDTO } = require('../dto/lanche.dto');

class LancheService {
  constructor(lancheRepository) {
    this.lancheRepository = lancheRepository;
  }

  listarLanches() {
    try {
      const data = this.lancheRepository.listarTodos();
      return data.map(l => LancheDTO.fromEntity(new Lanche(l)));
    } catch (erro) {
      throw new HttpException(erro.message, 400);
    }
  }

  buscarLanche(id) {
    try {
      const data = this.lancheRepository.buscarPorId(id);
      if (!data) {
        throw new HttpException('Lanche não encontrado', 404);
      }
      return LancheDTO.fromEntity(new Lanche(data));
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }
      throw new HttpException(erro.message, 400);
    }
  }
}

module.exports = { LancheService };
