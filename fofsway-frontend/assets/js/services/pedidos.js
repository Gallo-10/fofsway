async function getCarrinho() {
  try {
    const response = await api.get('/carrinho');
    if (response.sucesso && response.data) {
      return response.data;
    }
    return { itens: [], total: 0 };
  } catch (error) {
    console.error('Erro ao buscar carrinho:', error);
    return { itens: [], total: 0 };
  }
}

async function getLanches() {
  try {
    const response = await api.get('/lanches');
    if (response.sucesso && response.data) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error('Erro ao buscar lanches:', error);
    return [];
  }
}

async function getProdutos() {
  try {
    const response = await api.get('/produtos');
    if (response.sucesso && response.data) {
      return response.data;
    }
    return { obrigatorios: [], adicionais: [], temperos: [] };
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    return { obrigatorios: [], adicionais: [], temperos: [] };
  }
}

function renderLancheCard(lanche) {
  return `
    <div class="card">
      <img src="${lanche.imagem}" alt="${lanche.nome}" class="card-image" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 180%22><rect fill=%22%23eee%22 width=%22300%22 height=%22180%22/><text x=%2250%%22 y=%2250%%22 text-anchor=%22middle%22 fill=%22%23999%22>Sem imagem</text></svg>'">
      <div class="card-body">
        <h3 class="card-title">${lanche.nome}</h3>
        <p class="card-description">${lanche.ingredientes.join(', ')}</p>
        <p class="card-price">${formatPrice(lanche.preco)}</p>
        <button class="btn btn-primary" onclick="handleAdicionarLanche(${lanche.id})">
          ADICIONAR AO CARRINHO ${formatPrice(lanche.preco)}
        </button>
      </div>
    </div>
  `;
}

function renderOptionCard(produto, tipo, selectedIds) {
  const isSelected = selectedIds.includes(produto.id);
  const isRequired = produto.categoria === 'obrigatorio';
  const isMultiSelect = tipo === 'adicionais' || tipo === 'temperos';

  return `
    <div class="option-card ${isSelected ? 'selected' : ''}" 
         data-id="${produto.id}" 
         data-tipo="${tipo}"
         data-multi="${isMultiSelect}"
         onclick="handleSelectOption(this, ${produto.id}, '${tipo}', ${isMultiSelect})">
      <div class="option-name">
        ${produto.nome}
        ${isRequired ? '<span class="option-required">*</span>' : ''}
      </div>
      <div class="option-price">${formatPrice(produto.preco)}</div>
    </div>
  `;
}

function renderCartItem(item, index) {
  const nome = item.tipo === 'Lanche' ? item.lancheNome : 'Lanche Montado';
  const detalhes = item.tipo === 'Montagem' && item.ingredientes 
    ? item.ingredientes.map(i => i.nome).join(', ')
    : '';

  return `
    <div class="cart-item" data-index="${index}">
      <div class="cart-item-info">
        <div class="cart-item-name">${nome}</div>
        ${detalhes ? `<div class="cart-item-details">${detalhes}</div>` : ''}
        <div class="cart-item-price">${formatPrice(item.subtotal)}</div>
      </div>
      <div class="quantity-control">
        <button class="quantity-btn" onclick="handleUpdateQuantity(${index}, -1)">−</button>
        <span class="quantity-value">${item.quantidade}</span>
        <button class="quantity-btn" onclick="handleUpdateQuantity(${index}, 1)">+</button>
      </div>
    </div>
  `;
}

function renderOrderCard(pedido) {
  const data = new Date(pedido.data);
  const dataFormatada = data.toLocaleDateString('pt-BR') + ' ' + data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return `
    <div class="order-card">
      <div class="order-header">
        ${pedido.detalhes ? '<span class="order-badge-fidelidade">Pago com pontos</span>' : ''}
        <span class="order-id">Pedido #${pedido.id.slice(0, 8)}</span>
        <span class="order-date">${dataFormatada}</span>
      </div>
      <div class="order-customer">Cliente: ${pedido.cliente}</div>
      <ul class="order-items">
        ${pedido.itens.map(item => {
          const nome = item.tipo === 'Lanche' ? item.lancheNome : 'Lanche Montado';
          const detalhes = item.tipo === 'Montagem' && item.ingredientes
            ? `<br><small style="color:var(--gray-500)">${item.ingredientes.map(i => i.nome).join(', ')}</small>`
            : '';
          return `<li class="order-item">
            <span>${item.quantidade}x ${nome}${detalhes}</span>
            <span>${formatPrice(item.subtotal)}</span>
          </li>`;
        }).join('')}
      </ul>
      <div class="order-total">
        <span>Total</span>
        <span>${formatPrice(pedido.total)}</span>
      </div>
    </div>
  `;
}

async function getFidelidade() {
  try {
    const response = await api.get('/fidelidade');
    if (response.sucesso && response.data) {
      return response.data;
    }
    return { pontos: 0, resgatados: 0, faltamParaPremio: 5 };
  } catch (error) {
    console.error('Erro ao buscar fidelidade:', error);
    return { pontos: 0, resgatados: 0, faltamParaPremio: 5 };
  }
}
