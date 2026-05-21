const { pedidoService } = require('../../application/services');
const { HttpException } = require('../../../core/exceptions/http.exception');

function listarPedidos(req, res) {
  try {
    const data = pedidoService.listarPedidos();
    res.json({ sucesso: true, data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

function enviarPedido(req, res) {
  try {
    const { cliente, resgatarPontos } = req.body || {};
    const data = pedidoService.enviarPedido(
      req.headers['x-usuario-id'],
      cliente,
      resgatarPontos
    );
    res.json({ sucesso: true, mensagem: 'Pedido enviado com sucesso', data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}

module.exports = {
  listarPedidos,
  enviarPedido
};
