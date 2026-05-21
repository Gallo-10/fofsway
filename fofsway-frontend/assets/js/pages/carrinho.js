let carrinhoData = { itens: [], total: 0 };
let fidelidadeData = { pontos: 0, faltamParaPremio: 5 };

document.addEventListener('DOMContentLoaded', async () => {
  await carregarCarrinho();
});

async function carregarCarrinho() {
  carrinhoData = await getCarrinho();
  fidelidadeData = await getFidelidade();
  renderCarrinho();
  renderFidelidade();
}

function renderCarrinho() {
  const cartItems = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
  const cartEmpty = document.getElementById('cart-empty');
  const cartTotalValue = document.getElementById('cart-total-value');

  if (!carrinhoData.itens || carrinhoData.itens.length === 0) {
    cartItems.style.display = 'none';
    cartSummary.style.display = 'none';
    cartEmpty.style.display = 'block';
    return;
  }

  cartItems.style.display = 'block';
  cartSummary.style.display = 'block';
  cartEmpty.style.display = 'none';

  cartItems.innerHTML = carrinhoData.itens.map((item, index) => renderCartItem(item, index)).join('');
  cartTotalValue.textContent = formatPrice(carrinhoData.total);
}

async function handleUpdateQuantity(index, change) {
  const item = carrinhoData.itens[index];
  const newQuantity = item.quantidade + change;

  if (newQuantity <= 0) {
    showToast('A quantidade deve ser maior que zero!', 'error');
    return;
  }

  const data = item.tipo === 'Lanche' 
    ? { lancheId: item.lancheId, quantidade: newQuantity }
    : { ingredientes: item.ingredientes, quantidade: newQuantity };

  const result = await adicionarCarrinho(data);
  
  if (result.sucesso) {
    await carregarCarrinho();
  } else {
    showToast(result.mensagem, 'error');
  }
}

async function handleLimparCarrinho() {
  if (!confirm('Tem certeza que deseja limpar o carrinho?')) {
    return;
  }

  const result = await deletarCarrinho();
  
  if (result.sucesso) {
    await carregarCarrinho();
  } else {
    showToast(result.mensagem, 'error');
  }
}

async function handleEnviarPedido(resgatarPontos = false) {
  const clienteNome = document.getElementById('cliente-nome').value.trim();

  if (!clienteNome) {
    showToast('Por favor, preencha o nome do cliente!', 'error');
    return;
  }

  if (!carrinhoData.itens || carrinhoData.itens.length === 0) {
    showToast('O carrinho está vazio!', 'error');
    return;
  }

  const result = await enviarPedido(clienteNome, resgatarPontos);

  if (result.sucesso) {
    showToast(resgatarPontos ? 'Pedido resgatado com pontos!' : 'Pedido enviado com sucesso!', 'success');
    window.location.href = 'pedidos.html';
  } else {
    showToast(result.mensagem, 'error');
  }
}

function renderFidelidade() {
  const section = document.getElementById('fidelidade-section');
  const btnResgatar = document.getElementById('btn-resgatar-pontos');
  const status = document.getElementById('fidelidade-status');
  const dots = document.getElementById('fidelidade-dots');

  if (!section || !btnResgatar || !status || !dots) return;

  const preenchidos = fidelidadeData.pontos % 5;
  dots.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="fidelidade-dot ${i < preenchidos ? 'filled' : ''}"></span>`
  ).join('');

  status.textContent = `${fidelidadeData.pontos}/5 pontos`;

  if (fidelidadeData.pontos >= 5) {
    btnResgatar.disabled = false;
    btnResgatar.textContent = 'Resgatar com Pontos';
  } else {
    btnResgatar.disabled = true;
    btnResgatar.textContent = `Faltam ${fidelidadeData.faltamParaPremio} para o prêmio`;
  }
}
