const { produtoService } = require('../../application/services');
const { HttpException } = require('../../../core/exceptions/http.exception');

function listarProdutos(req, res) {
  try {
    const data = produtoService.listarProdutos();
    res.json({ sucesso: true, data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

function buscarProduto(req, res) {
  try {
    const data = produtoService.buscarProduto(req.params.id);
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
  listarProdutos,
  buscarProduto
};
