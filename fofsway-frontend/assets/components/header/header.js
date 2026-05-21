async function updateCartBadge() {
  try {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;

    const response = await api.get('/carrinho');
    if (response.sucesso && response.data && response.data.itens) {
      const totalItens = response.data.itens.reduce((sum, item) => sum + item.quantidade, 0);
      badge.textContent = totalItens;
      badge.style.display = totalItens > 0 ? 'flex' : 'none';
    } else {
      badge.textContent = '0';
      badge.style.display = 'none';
    }
  } catch (error) {
    console.error('Erro ao atualizar badge do carrinho:', error);
  }
}

(function() {
  const scripts = document.getElementsByTagName('script');
  const currentScript = scripts[scripts.length - 1];
  const activePage = currentScript.getAttribute('data-active') || 'lanches';

  async function loadHeader() {
    const container = document.getElementById('header-container');
    if (!container) return;

    try {
      const response = await fetch('assets/components/header/header.html');
      if (!response.ok) throw new Error('Header not found');

      const html = await response.text();
      container.innerHTML = html;

      const activeTab = container.querySelector(`.nav-tab[data-page="${activePage}"]`);
      if (activeTab) {
        activeTab.classList.add('active');
      }

      updateCartBadge();
    } catch (error) {
      console.error('Erro ao carregar header:', error);
    }
  }

  loadHeader();
})();
