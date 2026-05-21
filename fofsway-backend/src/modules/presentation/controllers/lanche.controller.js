const { lancheService } = require('../../application/services');
const { HttpException } = require('../../../core/exceptions/http.exception');

function listarLanches(req, res) {
  try {
    const data = lancheService.listarLanches();
    res.json({ sucesso: true, data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

function buscarLanche(req, res) {
  try {
    const data = lancheService.buscarLanche(req.params.id);
    res.json({ sucesso: true, data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

module.exports = {
  listarLanches,
  buscarLanche
};
