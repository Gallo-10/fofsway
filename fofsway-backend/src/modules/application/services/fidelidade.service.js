const { HttpException } = require('../../../core/exceptions/http.exception');
const { FidelidadeDTO } = require('../dto/fidelidade.dto');

class FidelidadeService {
  constructor(fidelidadeRepository) {
    this.fidelidadeRepository = fidelidadeRepository;
  }

  obterFidelidade(usuarioId) {
    if (!usuarioId) {
      throw new HttpException('Header x-usuario-id é obrigatório');
    }
    try {
      const fidelidade = this.fidelidadeRepository.obterPorUsuarioId(usuarioId);
      return FidelidadeDTO.fromEntity(fidelidade);
    } catch (erro) {
      if (erro instanceof HttpException) throw erro;
      throw new HttpException(erro.message, 400);
    }
  }

  adicionarPontos(usuarioId, qtd) {
    try {
      const fidelidade = this.fidelidadeRepository.obterPorUsuarioId(usuarioId);
      fidelidade.adicionarPontos(qtd);
      this.fidelidadeRepository.salvar(fidelidade);
      return FidelidadeDTO.fromEntity(fidelidade);
    } catch (erro) {
      if (erro instanceof HttpException) throw erro;
      throw new HttpException(erro.message, 400);
    }
  }

  resgatar(usuarioId) {
    if (!usuarioId) {
      throw new HttpException('Header x-usuario-id é obrigatório');
    }
    try {
      const fidelidade = this.fidelidadeRepository.obterPorUsuarioId(usuarioId);
      if (!fidelidade.podeResgatar()) {
        throw new HttpException('Pontos insuficientes para resgate (mínimo 5 pontos)');
      }
      fidelidade.resgatar();
      this.fidelidadeRepository.salvar(fidelidade);
      return FidelidadeDTO.fromEntity(fidelidade);
    } catch (erro) {
      if (erro instanceof HttpException) throw erro;
      throw new HttpException(erro.message, 400);
    }
  }
}
module.exports = { FidelidadeService };
