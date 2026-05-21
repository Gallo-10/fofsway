let currentStep = 0;
let selectedIds = new Set();
let steps = [];
let allProducts = [];

document.addEventListener('DOMContentLoaded', async () => {
  await carregarProdutos();
});

async function carregarProdutos() {
  const data = await getProdutos();
  allProducts = [];

  steps = [];

  if (data.obrigatorios && data.obrigatorios.length > 0) {
    const groups = {};
    for (const p of data.obrigatorios) {
      if (!groups[p.categoria]) groups[p.categoria] = [];
      groups[p.categoria].push(p);
    }

    for (const [categoria, products] of Object.entries(groups)) {
      steps.push({
        key: `obrigatorio-${categoria}`,
        label: categoria,
        products,
        required: true,
        multiSelect: false
      });
    }

    allProducts.push(...data.obrigatorios);
  }

  if (data.adicionais && data.adicionais.length > 0) {
    steps.push({
      key: 'adicionais',
      label: 'Adicionais',
      products: data.adicionais,
      required: false,
      multiSelect: true
    });
    allProducts.push(...data.adicionais);
  }

  if (data.temperos && data.temperos.length > 0) {
    steps.push({
      key: 'temperos',
      label: 'Temperos e Molhos',
      products: data.temperos,
      required: false,
      multiSelect: true
    });
    allProducts.push(...data.temperos);
  }

  renderStepper();
  renderAllSteps();
  updateStepUI();
  updateSummary();
}

function renderStepper() {
  const stepper = document.getElementById('stepper');
  stepper.innerHTML = steps.map((step, index) => `
    <div class="step" data-step="${index}" onclick="goToStep(${index})">
      ${step.label}${step.required ? ' *' : ''}
    </div>
  `).join('');
}

function renderAllSteps() {
  const container = document.getElementById('steps-content');
  container.innerHTML = steps.map((step, stepIndex) => `
    <div class="step-content" id="step-${stepIndex}">
      <h3>${step.label}${step.required ? ' *' : ' (opcional)'}</h3>
      <div class="options-grid" id="options-${stepIndex}">
        ${step.products.map(produto => renderProductCard(produto, step)).join('')}
      </div>
    </div>
  `).join('');
}

function renderStepOptions(stepIndex) {
  const grid = document.getElementById(`options-${stepIndex}`);
  if (!grid) return;
  const step = steps[stepIndex];
  if (!step) return;
  grid.innerHTML = step.products.map(produto => renderProductCard(produto, step)).join('');
}

function renderProductCard(produto, step) {
  const isSelected = selectedIds.has(produto.id);

  return `
    <div class="option-card ${isSelected ? 'selected' : ''}"
         data-id="${produto.id}"
         data-step="${step.key}"
         onclick="handleSelectOption(${produto.id}, '${step.key}')">
      <div class="option-name">
        ${produto.nome}
        ${step.required ? '<span class="option-required">*</span>' : ''}
      </div>
      <div class="option-price">${formatPrice(produto.preco)}</div>
    </div>
  `;
}

function handleSelectOption(productId, stepKey) {
  const step = steps.find(s => s.key === stepKey);
  if (!step) return;

  if (!step.multiSelect) {
    const othersInStep = step.products.filter(p => p.id !== productId && selectedIds.has(p.id));
    if (othersInStep.length > 0) {
      othersInStep.forEach(p => selectedIds.delete(p.id));
    }
  }

  if (selectedIds.has(productId)) {
    selectedIds.delete(productId);
  } else {
    selectedIds.add(productId);
  }

  renderStepOptions(currentStep);
  updateSummary();
}

function goToStep(stepIndex) {
  if (stepIndex < 0 || stepIndex >= steps.length) return;
  currentStep = stepIndex;
  updateStepUI();
}

function nextStep() {
  if (currentStep < steps.length - 1) {
    currentStep++;
    updateStepUI();
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    updateStepUI();
  }
}

function updateStepUI() {
  document.querySelectorAll('.step').forEach((step, index) => {
    step.classList.remove('active', 'completed');
    if (index === currentStep) {
      step.classList.add('active');
    } else if (index < currentStep) {
      step.classList.add('completed');
    }
  });

  document.querySelectorAll('.step-content').forEach((content, index) => {
    content.classList.toggle('active', index === currentStep);
  });

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnAddCart = document.getElementById('btn-add-cart');

  btnPrev.style.display = currentStep > 0 ? 'inline-flex' : 'none';

  if (currentStep === steps.length - 1) {
    btnNext.style.display = 'none';
    btnAddCart.style.display = 'inline-flex';
  } else {
    btnNext.style.display = 'inline-flex';
    btnAddCart.style.display = 'none';
  }
}

function updateSummary() {
  const summaryList = document.getElementById('summary-list');
  const summaryTotal = document.getElementById('summary-total');

  const selectedProducts = allProducts.filter(p => selectedIds.has(p.id));
  const total = selectedProducts.reduce((sum, p) => sum + p.preco, 0);

  if (selectedProducts.length === 0) {
    summaryList.innerHTML = '<li class="summary-item" style="color: var(--gray-500);">Nenhum item selecionado</li>';
  } else {
    summaryList.innerHTML = selectedProducts.map(p => `
      <li class="summary-item">
        <span>${p.nome}</span>
        <span>${formatPrice(p.preco)}</span>
      </li>
    `).join('');
  }

  summaryTotal.textContent = formatPrice(total);
}

function getSelectedProducts() {
  return allProducts
    .filter(p => selectedIds.has(p.id))
    .map(p => ({
      id: p.id,
      nome: p.nome,
      preco: p.preco,
      categoria: p.categoria
    }));
}

function validateMontagem() {
  for (const step of steps) {
    if (!step.required) continue;

    const selected = step.products.filter(p => selectedIds.has(p.id));
    if (selected.length === 0) {
      return {
        valido: false,
        mensagem: `Selecione pelo menos um item em "${step.label}"!`
      };
    }
  }

  return { valido: true };
}

async function handleAdicionarMontagem() {
  const validation = validateMontagem();

  if (!validation.valido) {
    showToast(validation.mensagem, 'error');
    return;
  }

  const ingredientes = getSelectedProducts();

  if (ingredientes.length === 0) {
    showToast('Selecione pelo menos um ingrediente!', 'error');
    return;
  }

  const result = await adicionarMontagemLancheAoCarrinho(ingredientes, 1);

  if (result.sucesso) {
    selectedIds.clear();
    renderAllSteps();
    updateStepUI();
    updateSummary();
    showToast('Lanche montado adicionado ao carrinho!', 'success');
    setTimeout(() => window.location.href = 'carrinho.html', 800);
  } else {
    showToast(result.mensagem, 'error');
  }
}
