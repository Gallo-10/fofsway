const { fidelidadeService } = require('../../application/services');
const { HttpException } = require('../../../core/exceptions/http.exception');

function obterFidelidade(req, res) {
  try {
    const data = fidelidadeService.obterFidelidade(req.headers['x-usuario-id']);
    res.json({ sucesso: true, data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

module.exports = { obterFidelidade };
