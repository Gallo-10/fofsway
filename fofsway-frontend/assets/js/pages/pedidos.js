document.addEventListener('DOMContentLoaded', async () => {
  await carregarPedidos();
});

async function carregarPedidos() {
  const ordersContainer = document.getElementById('orders-container');
  const ordersEmpty = document.getElementById('orders-empty');

  try {
    const Lista = await listarPedidos();

    if (!Lista || Lista.length === 0) {
      ordersContainer.style.display = 'none';
      ordersEmpty.style.display = 'block';
      return;
    }

    ordersContainer.style.display = 'flex';
    ordersEmpty.style.display = 'none';

    ordersContainer.innerHTML = Lista
      .sort((a, b) => new Date(b.data) - new Date(a.data))
      .map(pedido => renderOrderCard(pedido))
      .join('');
  } catch (error) {
    ordersContainer.innerHTML = `
      <div class="empty-state">
        <p>Erro ao carregar pedidos. Tente novamente.</p>
      </div>
    `;
    console.error(error);
  }
}
