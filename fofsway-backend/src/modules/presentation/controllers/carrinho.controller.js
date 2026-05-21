const { carrinhoService } = require('../../application/services');
const { HttpException } = require('../../../core/exceptions/http.exception');

function obterCarrinho(req, res) {
  try {
    const data = carrinhoService.obterCarrinho(req.headers['x-usuario-id']);
    res.json({ sucesso: true, data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

function adicionarCarrinho(req, res) {
  try {
    const { ingredientes, lancheId, quantidade } = req.body || {};
    const usuarioId = req.headers['x-usuario-id'];

    if (ingredientes) {
      const data = carrinhoService.adicionarMontagemLancheAoCarrinho(usuarioId, ingredientes, quantidade);
      return res.json({ sucesso: true, mensagem: 'Lanche personalizado adicionado ao carrinho', data });
    }

    const data = carrinhoService.adicionarLancheAoCarrinho(usuarioId, lancheId, quantidade);
    res.json({ sucesso: true, mensagem: 'Lanche adicionado ao carrinho', data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

function limparCarrinho(req, res) {
  try {
    const data = carrinhoService.limparCarrinho(req.headers['x-usuario-id']);
    res.json({ sucesso: true, ...data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

module.exports = {
  obterCarrinho,
  adicionarCarrinho,
  limparCarrinho
};
