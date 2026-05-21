# Fofsway Frontend

Interface web do sistema de comandas da rede Fofsway. Implementado com **HTML5, CSS3, JavaScript puro** e **axios** para comunicação com a API.

## Tecnologias

- **JavaScript puro** (vanilla ES6) — sem frameworks (requisito #2)
- **HTML5 + CSS3** — layout responsivo com CSS custom properties
- **axios** — cliente HTTP via CDN (substituição do `fetch` nativo, requisito #2)

## Como executar

Sirva os arquivos estáticos com qualquer servidor HTTP:

```bash
# Opção 1: Python
python3 -m http.server 3000

# Opção 2: npx serve
npx serve . -p 3000
```

Acesse `http://localhost:3000`. O backend precisa estar rodando em `http://localhost:8080`.

---

## Requisitos atendidos pelo Frontend

| # | Requisito | Onde está implementado |
|---|-----------|----------------------|
| 2 | JS puro, HTML, CSS, axios | `assets/js/lib/api.js` (axios CDN nos 4 HTMLs) |
| 3 | Escolher lanche pré-definido e adicionar ao carrinho | `index.html` → `pages/lanches.js` → `POST /carrinho` |
| 4 | Não permitir quantidade ≤ 0 + alerta | `services/pedido.js:50,60` + `pages/carrinho.js:handleUpdateQuantity` |
| 5 | Criar lanche customizado (Montar lanche) | `montar.html` (stepper) → `pages/montar.js` |
| 6 | Preencher itens obrigatórios (*) + alerta | `pages/montar.js:validateMontagem()` |
| 7 | Única opção nos itens obrigatórios | `pages/montar.js:handleSelectOption()` (`multiSelect: false`) |
| 8 | Adicionais/Temperos opcionais multi-seleção | Steps com `required: false` e `multiSelect: true` |
| 9 | Validar ao clicar "Inserir no carrinho" | Validação em `handleAdicionarLanche` e `handleAdicionarMontagem` |
| 10 | Botão "Limpar carrinho" esvazia | `pages/carrinho.js:handleLimparCarrinho()` → `DELETE /carrinho` |
| 12 | "Enviar pedido" valida nome e carrinho | `pages/carrinho.js:handleEnviarPedido()` → `PUT /pedidos` |
| 13 | Tela "Pedidos" mostra histórico | `pedidos.html` → `pages/pedidos.js` → `GET /pedidos` |
| 14 | 6 funções no arquivo `pedido.js` | `services/pedido.js` — todas as 6 funções exigidas |
| 15 | Funções adicionais no arquivo `pedidos.js` | `services/pedidos.js` — `getCarrinho`, `getLanches`, `getProdutos`, render functions, `getFidelidade` |
| 18 | Selo Fidelidade (UI) | `pages/carrinho.js:renderFidelidade()` + botão "Resgatar com Pontos" + badge no histórico |

---

### Requisito #2 — axios como cliente HTTP

A comunicação com o backend é feita exclusivamente via **axios**. O módulo `api.js` encapsula todos os métodos com tratamento de erro que preserva o contrato `{ sucesso, mensagem }` mesmo em respostas HTTP de erro.

```
fofsway-frontend/assets/js/lib/api.js
```

```js
const api = {
  async get(endpoint) {
    try {
      const response = await axios.get(`${API_BASE_URL}${endpoint}`, {
        headers: { 'x-usuario-id': getUsuarioId() }
      });
      return response.data;
    } catch (error) {
      if (error.response) return error.response.data;
      throw error;
    }
  },

  async post(endpoint, data) {
    try {
      const response = await axios.post(`${API_BASE_URL}${endpoint}`, data, {
        headers: {
          'Content-Type': 'application/json',
          'x-usuario-id': getUsuarioId()
        }
      });
      return response.data;
    } catch (error) {
      if (error.response) return error.response.data;
      throw error;
    }
  },
  // ... put, delete seguem mesmo padrão
};
```

O CDN do axios é carregado nos 4 arquivos HTML antes de `api.js`:

```html
<script src="https://cdn.jsdelivr.net/npm/axios@1.9.0/dist/axios.min.js"></script>
```

---

### Requisito #3 — Escolher lanche pré-definido e adicionar ao carrinho

A tela inicial (`index.html`) carrega os lanches via `GET /lanches` e renderiza cards com nome, ingredientes, preço e botão de adicionar.

```
fofsway-frontend/assets/js/pages/lanches.js
```

```js
async function carregarLanches() {
  const lanches = await getLanches();
  container.innerHTML = lanches.map(lanche => renderLancheCard(lanche)).join('');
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
```

---

### Requisito #4 — Não permitir quantidade ≤ 0 + alerta

A validação ocorre tanto no frontend quanto no backend. O sistema exibe um toast de erro e bloqueia a ação.

```
fofsway-frontend/assets/js/services/pedido.js
```

```js
async function adicionarLancheAoCarrinho(lancheId, quantidade = 1) {
  if (quantidade <= 0) {
    showToast('A quantidade deve ser maior que zero!', 'error');
    return { sucesso: false, mensagem: 'Quantidade inválida' };
  }
  return adicionarCarrinho({ lancheId, quantidade });
}
```

No carrinho, ao alterar quantidade com os botões `+`/`−`:

```
fofsway-frontend/assets/js/pages/carrinho.js
```

```js
async function handleUpdateQuantity(index, change) {
  const newQuantity = item.quantidade + change;
  if (newQuantity <= 0) {
    showToast('A quantidade deve ser maior que zero!', 'error');
    return;
  }
  // ...
}
```

---

### Requisito #5 — Criar lanche customizado na tela "Montar lanche"

A página `montar.html` implementa um **wizard multi-etapas** (stepper) onde o cliente seleciona ingredientes categoria por categoria: Pães, Proteínas, Adicionais e Temperos.

```
fofsway-frontend/assets/js/pages/montar.js
```

```js
async function carregarProdutos() {
  const data = await getProdutos();
  // Agrupa obrigatórios por categoria → cada grupo vira um step
  // Adicionais e Temperos viram steps opcionais com multiSelect: true
  steps = [];

  for (const [categoria, products] of Object.entries(groups)) {
    steps.push({
      key: `obrigatorio-${categoria}`,
      label: categoria,
      products,
      required: true,
      multiSelect: false
    });
  }
  // ... adicionais e temperos com required: false, multiSelect: true
}
```

---

### Requisito #6 — Itens obrigatórios (*) antes de inserir + alerta

Ao clicar em "Inserir no Carrinho" na tela de montagem, a função `validateMontagem()` verifica se cada step obrigatório possui pelo menos um item selecionado.

```
fofsway-frontend/assets/js/pages/montar.js
```

```js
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
    showToast(validation.mensagem, 'error');   // ← alerta visual
    return;
  }
  // ...
}
```

---

### Requisito #7 — Não marcar mais de uma opção dos itens obrigatórios

Quando um step tem `multiSelect: false` (todos os obrigatórios), ao selecionar uma opção, as demais do mesmo step são automaticamente desselecionadas.

```
fofsway-frontend/assets/js/pages/montar.js
```

```js
function handleSelectOption(productId, stepKey) {
  const step = steps.find(s => s.key === stepKey);

  if (!step.multiSelect) {
    // Remove qualquer outra seleção no mesmo step
    const othersInStep = step.products.filter(
      p => p.id !== productId && selectedIds.has(p.id)
    );
    if (othersInStep.length > 0) {
      othersInStep.forEach(p => selectedIds.delete(p.id));
    }
  }
  // toggle seleção do item clicado
  if (selectedIds.has(productId)) {
    selectedIds.delete(productId);
  } else {
    selectedIds.add(productId);
  }
}
```

---

### Requisito #8 — Adicionais e Temperos opcionais com multi-seleção

Os steps de Adicionais e Temperos são configurados com `required: false` e `multiSelect: true`, permitindo selecionar vários itens ou nenhum.

```
fofsway-frontend/assets/js/pages/montar.js
```

```js
if (data.adicionais && data.adicionais.length > 0) {
  steps.push({
    key: 'adicionais',
    label: 'Adicionais',
    products: data.adicionais,
    required: false,       // ← não bloqueia envio se vazio
    multiSelect: true       // ← permite bacon + cebola simultaneamente
  });
}
```

---

### Requisito #9 — Validar preenchimento ao clicar "Inserir no carrinho"

Tanto na tela de Lanches quanto na de Montar, o botão "Inserir no Carrinho" dispara validações antes de enviar:

**Tela Lanches** (`handleAdicionarLanche`): valida quantidade > 0, depois chama `POST /carrinho` com `{ lancheId, quantidade }`.

**Tela Montar** (`handleAdicionarMontagem`): chama `validateMontagem()` (itens obrigatórios + quantidade), depois `adicionarMontagemLancheAoCarrinho(ingredientes, 1)` que valida novamente quantidade e ingredientes não vazios, e envia `POST /carrinho` com `{ ingredientes, quantidade }`.

---

### Requisito #10 — Botão "Limpar carrinho" esvazia o carrinho

```
fofsway-frontend/assets/js/pages/carrinho.js
```

```js
async function handleLimparCarrinho() {
  if (!confirm('Tem certeza que deseja limpar o carrinho?')) return;
  const result = await deletarCarrinho();   // DELETE /carrinho
  if (result.sucesso) {
    await carregarCarrinho();               // recarrega UI vazia
  } else {
    showToast(result.mensagem, 'error');
  }
}
```

---

### Requisito #12 — "Enviar pedido" valida carrinho e nome do cliente

O botão "Enviar Pedido" valida duas condições antes de prosseguir:

```
fofsway-frontend/assets/js/pages/carrinho.js
```

```js
async function handleEnviarPedido(resgatarPontos = false) {
  const clienteNome = document.getElementById('cliente-nome').value.trim();

  if (!clienteNome) {
    showToast('Por favor, preencha o nome do cliente!', 'error');  // ← alerta
    return;
  }

  if (!carrinhoData.itens || carrinhoData.itens.length === 0) {
    showToast('O carrinho está vazio!', 'error');                  // ← alerta
    return;
  }

  const result = await enviarPedido(clienteNome, resgatarPontos);  // PUT /pedidos

  if (result.sucesso) {
    showToast('Pedido enviado com sucesso!', 'success');
    window.location.href = 'pedidos.html';  // redireciona para histórico
  } else {
    showToast(result.mensagem, 'error');
  }
}
```

---

### Requisito #13 — Tela "Pedidos" mostra todos os pedidos

A página `pedidos.html` carrega o histórico via `GET /pedidos`, ordena por data (mais recente primeiro) e renderiza cards com ID, cliente, itens e total.

```
fofsway-frontend/assets/js/pages/pedidos.js
```

```js
async function carregarPedidos() {
  const Lista = await listarPedidos();

  if (!Lista || Lista.length === 0) {
    ordersEmpty.style.display = 'block';    // estado vazio
    return;
  }

  ordersContainer.innerHTML = Lista
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .map(pedido => renderOrderCard(pedido))
    .join('');
}
```

---

### Requisito #14 — Funções no arquivo `pedido.js`

As 6 funções exigidas estão implementadas em `assets/js/services/pedido.js`:

```
fofsway-frontend/assets/js/services/pedido.js
```

| Função | Descrição |
|--------|-----------|
| `listarPedidos()` | `GET /pedidos` → retorna array de pedidos |
| `adicionarCarrinho(data)` | `POST /carrinho` → insere item e atualiza badge |
| `deletarCarrinho()` | `DELETE /carrinho` → esvazia e atualiza badge |
| `enviarPedido(cliente, resgatarPontos)` | `PUT /pedidos` → converte carrinho em pedido |
| `adicionarLancheAoCarrinho(lancheId, quantidade)` | Valida quantidade > 0, chama `adicionarCarrinho` |
| `adicionarMontagemLancheAoCarrinho(ingredientes, quantidade)` | Valida quantidade e ingredientes, chama `adicionarCarrinho` |

---

### Requisito #15 — Funções adicionais no arquivo `pedidos.js`

Funções complementares em `assets/js/services/pedidos.js`:

```
fofsway-frontend/assets/js/services/pedidos.js
```

| Função | Descrição |
|--------|-----------|
| `getCarrinho()` | `GET /carrinho` → dados do carrinho |
| `getLanches()` | `GET /lanches` → lista de lanches prontos |
| `getProdutos()` | `GET /produtos` → ingredientes agrupados |
| `renderLancheCard(lanche)` | HTML do card de lanche |
| `renderCartItem(item, index)` | HTML do item no carrinho |
| `renderOrderCard(pedido)` | HTML do card de pedido (com badge de fidelidade) |
| `getFidelidade()` | `GET /fidelidade` → pontos de fidelidade |

---

### Requisito #18 — Selo Fidelidade (UI)

A seção de fidelidade aparece na tela do carrinho com 5 círculos que preenchem conforme o cliente acumula pontos. Ao atingir 5 pontos, o botão "Resgatar com Pontos" habilita.

```
fofsway-frontend/assets/js/pages/carrinho.js
```

```js
function renderFidelidade() {
  const preenchidos = fidelidadeData.pontos % 5;

  // Renderiza 5 círculos (● = preenchido, ○ = vazio)
  dots.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="fidelidade-dot ${i < preenchidos ? 'filled' : ''}"></span>`
  ).join('');

  if (fidelidadeData.pontos >= 5) {
    btnResgatar.disabled = false;
    btnResgatar.textContent = 'Resgatar com Pontos';
  } else {
    btnResgatar.disabled = true;
    btnResgatar.textContent = `Faltam ${fidelidadeData.faltamParaPremio} para o prêmio`;
  }
}
```

Pedidos pagos com pontos exibem badge na tela de histórico:

```
fofsway-frontend/assets/js/services/pedidos.js
```

```js
function renderOrderCard(pedido) {
  return `
    <div class="order-card">
      <div class="order-header">
        ${pedido.detalhes
          ? '<span class="order-badge-fidelidade">Pago com pontos</span>'
          : ''}
        ...
      </div>
      ...
    </div>
  `;
}
```

---

## Estrutura do projeto

```
fofsway-frontend/
├── index.html                       # Tela de Lanches Prontos
├── montar.html                      # Tela de Montar Lanche (wizard)
├── carrinho.html                    # Tela do Carrinho + Fidelidade
├── pedidos.html                     # Tela de Histórico de Pedidos
└── assets/
    ├── components/
    │   ├── header/
    │   │   ├── header.html          # Navbar reutilizável
    │   │   └── header.js            # Lógica da navbar + badge do carrinho
    │   └── toast/
    │       └── toast.js             # Sistema de notificações toast
    ├── css/
    │   ├── global.css               # Estilos base + header + botões + toast
    │   ├── lanches.css              # Grid de cards de lanches
    │   ├── montar.css               # Stepper + opções + painel resumo
    │   ├── carrinho.css             # Itens do carrinho + fidelidade
    │   └── pedidos.css              # Cards de pedidos + badge fidelidade
    └── js/
        ├── lib/
        │   ├── api.js               # Cliente HTTP (axios)
        │   └── utils.js             # formatPrice()
        ├── pages/
        │   ├── lanches.js           # Controller da página Lanches
        │   ├── montar.js            # Controller da página Montar
        │   ├── carrinho.js          # Controller da página Carrinho
        │   └── pedidos.js           # Controller da página Pedidos
        └── services/
            ├── pedido.js            # 6 funções principais (req #14)
            └── pedidos.js           # Funções auxiliares + renderização (req #15)
```

## UX / Componentes

- **Toast notifications**: feedback visual de sucesso (verde) e erro (vermelho) com auto-dismiss de 3 segundos
- **Empty states**: mensagens amigáveis quando não há lanches, carrinho vazio ou sem pedidos
- **Loading states**: indicador de "Carregando..." durante chamadas à API
- **Cart badge**: contador de itens no ícone do carrinho do header, atualizado a cada mutação
- **Stepper visual**: indicador de progresso na montagem de lanche com estados active/completed
- **Painel de resumo**: preview em tempo real dos ingredientes selecionados e preço total na tela de montagem
- **Confirmação de exclusão**: `confirm()` antes de limpar o carrinho
