async function listarPedidos() {
  try {
    const response = await api.get('/pedidos');
    if (response.sucesso) {
      return response.data || [];
    }
    return [];
  } catch (error) {
    console.error('Erro ao listar pedidos:', error);
    return [];
  }
}

async function adicionarCarrinho(data) {
  try {
    const response = await api.post('/carrinho', data);
    if (response.sucesso) {
      updateCartBadge();
      return { sucesso: true, mensagem: response.mensagem };
    }
    return { sucesso: false, mensagem: response.mensagem || 'Erro ao adicionar ao carrinho' };
  } catch (error) {
    console.error('Erro ao adicionar ao carrinho:', error);
    return { sucesso: false, mensagem: 'Erro ao adicionar ao carrinho' };
  }
}

async function deletarCarrinho() {
  try {
    const response = await api.delete('/carrinho');
    if (response.sucesso) {
      updateCartBadge();
      return { sucesso: true, mensagem: response.mensagem };
    }
    return { sucesso: false, mensagem: response.mensagem || 'Erro ao limpar carrinho' };
  } catch (error) {
    console.error('Erro ao limpar carrinho:', error);
    return { sucesso: false, mensagem: 'Erro ao limpar carrinho' };
  }
}

async function enviarPedido(cliente, resgatarPontos = false) {
  try {
    const response = await api.put('/pedidos', { cliente, resgatarPontos });
    if (response.sucesso) {
      updateCartBadge();
      return { sucesso: true, mensagem: response.mensagem, data: response.data };
    }
    return { sucesso: false, mensagem: response.mensagem || 'Erro ao enviar pedido' };
  } catch (error) {
    console.error('Erro ao enviar pedido:', error);
    return { sucesso: false, mensagem: 'Erro ao enviar pedido' };
  }
}

async function adicionarLancheAoCarrinho(lancheId, quantidade = 1) {
  if (quantidade <= 0) {
    showToast('A quantidade deve ser maior que zero!', 'error');
    return { sucesso: false, mensagem: 'Quantidade inválida' };
  }

  return adicionarCarrinho({
    lancheId: lancheId,
    quantidade: quantidade
  });
}

async function adicionarMontagemLancheAoCarrinho(ingredientes, quantidade = 1) {
  if (quantidade <= 0) {
    showToast('A quantidade deve ser maior que zero!', 'error');
    return { sucesso: false, mensagem: 'Quantidade inválida' };
  }

  if (!ingredientes || ingredientes.length === 0) {
    showToast('Selecione pelo menos um ingrediente!', 'error');
    return { sucesso: false, mensagem: 'Nenhum ingrediente selecionado' };
  }

  return adicionarCarrinho({
    ingredientes: ingredientes,
    quantidade: quantidade
  });
}
