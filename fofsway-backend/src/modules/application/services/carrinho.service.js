const { ItemCarrinho } = require('../../domain/entities');
const { MontagemLanche } = require('../../domain/value-objects/montagem-lanche.vo');
const { HttpException } = require('../../../core/exceptions/http.exception');
const { CarrinhoDTO } = require('../dto/carrinho.dto');

class CarrinhoService {
  constructor(carrinhoRepository, lancheRepository, produtoRepository) {
    this.carrinhoRepository = carrinhoRepository;
    this.lancheRepository = lancheRepository;
    this.produtoRepository = produtoRepository;
  }

  obterCarrinho(usuarioId) {
    if (!usuarioId) {
      throw new HttpException('Header x-usuario-id é obrigatório');
    }

    try {
      let carrinho = this.carrinhoRepository.obterPorUsuarioId(usuarioId);
      if (!carrinho) {
        carrinho = this.carrinhoRepository.criarCarrinho(usuarioId);
      }
      return CarrinhoDTO.fromEntity(carrinho);
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }
      throw new HttpException(erro.message, 400);
    }
  }

  adicionarLancheAoCarrinho(usuarioId, lancheId, quantidade) {
    if (!usuarioId) {
      throw new HttpException('Header x-usuario-id é obrigatório');
    }
    if (!lancheId) {
      throw new HttpException('LancheId é obrigatório');
    }
    if (quantidade == null) {
      throw new HttpException('Quantidade é obrigatória');
    }

    try {
      const lanche = this.lancheRepository.buscarPorId(lancheId);
      if (!lanche) {
        throw new HttpException('Lanche não encontrado');
      }

      let carrinho = this.carrinhoRepository.obterPorUsuarioId(usuarioId);
      if (!carrinho) {
        carrinho = this.carrinhoRepository.criarCarrinho(usuarioId);
      }

      const item = new ItemCarrinho({
        tipo: 'Lanche',
        precoUnitario: lanche.preco,
        lancheId: lanche.id,
        lancheNome: lanche.nome,
        lanchePreco: lanche.preco,
        quantidade: quantidade
      });

      carrinho.adicionarItem(item);
      this.carrinhoRepository.salvar(carrinho);

      return CarrinhoDTO.fromEntity(carrinho);
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }
      throw new HttpException(erro.message, 400);
    }
  }

  adicionarMontagemLancheAoCarrinho(usuarioId, ingredientes, quantidade) {
    if (!usuarioId) {
      throw new HttpException('Header x-usuario-id é obrigatório');
    }
    if (!ingredientes) {
      throw new HttpException('Ingredientes é obrigatório');
    }
    if (quantidade == null) {
      throw new HttpException('Quantidade é obrigatória');
    }

    try {
      const obrigatorios = this.produtoRepository.buscarPorCategoria('obrigatorios');
      const montagem = new MontagemLanche({ ingredientes, quantidade });
      const validacao = montagem.validar(obrigatorios);

      if (!validacao.valido) {
        throw new HttpException(validacao.erros.join(', '));
      }

      let carrinho = this.carrinhoRepository.obterPorUsuarioId(usuarioId);
      if (!carrinho) {
        carrinho = this.carrinhoRepository.criarCarrinho(usuarioId);
      }

      const montagemPrecoUnitario = montagem.ingredientes.reduce((sum, ing) => sum + ing.preco, 0);

      const item = new ItemCarrinho({
        tipo: 'Montagem',
        precoUnitario: montagemPrecoUnitario,
        ingredientes: montagem.ingredientes,
        quantidade: montagem.quantidade
      });
      carrinho.adicionarItem(item);
      this.carrinhoRepository.salvar(carrinho);

      return CarrinhoDTO.fromEntity(carrinho);
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }
      throw new HttpException(erro.message, 400);
    }
  }

  limparCarrinho(usuarioId) {
    if (!usuarioId) {
      throw new HttpException('Header x-usuario-id é obrigatório');
    }

    try {
      const limpou = this.carrinhoRepository.limpar(usuarioId);
      if (!limpou) {
        throw new HttpException('Carrinho não encontrado', 404);
      }
      return { mensagem: 'Carrinho limpo com sucesso' };
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }
      throw new HttpException(erro.message, 400);
    }
  }
}

module.exports = { CarrinhoService };
