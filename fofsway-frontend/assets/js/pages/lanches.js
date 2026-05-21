document.addEventListener('DOMContentLoaded', async () => {
  await carregarLanches();
});

async function carregarLanches() {
  const container = document.getElementById('lanches-container');
  
  try {
    const lanches = await getLanches();
    
    if (lanches.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Nenhum lanche disponível no momento.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = lanches.map(lanche => renderLancheCard(lanche)).join('');
  } catch (error) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Erro ao carregar lanches. Tente novamente.</p>
      </div>
    `;
    console.error(error);
  }
}

async function handleAdicionarLanche(lancheId) {
  const result = await adicionarLancheAoCarrinho(lancheId, 1);
  
  if (result.sucesso) {
    showToast('Lanche adicionado ao carrinho!', 'success');
    await updateCartBadge();
  } else {
    showToast(result.mensagem, 'error');
  }
}
