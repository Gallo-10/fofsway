# Fofsway — Sistema de Comandas

Teste técnico para Pier System. Sistema web para atendentes de restaurante
gerenciarem comandas e enviarem pedidos para a cozinha.

## Estrutura

| Diretório | Tecnologia | Descrição |
|-----------|-----------|-----------|
| `fofsway-backend/` | Express.js | API REST simulando backend (porta 8080) |
| `fofsway-frontend/` | Vanilla JS + axios | Interface web pura (HTML/CSS/JS) |

## Requisitos atendidos

| # | Requisito | Onde está implementado |
|---|-----------|----------------------|
| 1 | Template "fofsway" | Estrutura com backend e frontend preservada |
| 2 | JS puro, HTML, CSS, Express, axios | Backend: Express + cors. Frontend: axios CDN em `fofsway-frontend/assets/js/lib/api.js` |
| 3 | Escolher lanche pré-definido | `fofsway-frontend/index.html` → `pages/lanches.js` → `POST /carrinho` |
| 4 | Não permitir quantidade ≤ 0 + alerta | `fofsway-frontend/assets/js/services/pedido.js:50,60` + `ItemCarrinho` entity no backend |
| 5 | Criar lanche customizado | `fofsway-frontend/montar.html` (stepper) → `pages/montar.js` |
| 6 | Preencher itens obrigatórios (*) + alerta | `pages/montar.js:validateMontagem()` + `MontagemLanche.vo.js` no backend |
| 7 | Única opção nos itens obrigatórios | `pages/montar.js:handleSelectOption()` + validação no `MontagemLanche.vo.js` |
| 8 | Adicionais/Temperos opcionais multi-seleção | Steps com `required: false` e `multiSelect: true` em `pages/montar.js` |
| 9 | Validar antes de "Inserir no carrinho" | Validação front + back em ambas as telas (Lanches e Montar) |
| 10 | "Limpar carrinho" esvazia | `pages/carrinho.js:handleLimparCarrinho()` → `DELETE /carrinho` |
| 11 | Um carrinho por cliente | Backend: `Map<usuarioId, Carrinho>`. Frontend: UUID em `localStorage` enviado como `x-usuario-id` |
| 12 | "Enviar pedido" valida nome e carrinho vazio | `pages/carrinho.js:handleEnviarPedido()` → `PUT /pedidos` |
| 13 | Tela "Pedidos" mostra todos os pedidos | `pedidos.html` → `pages/pedidos.js` → `GET /pedidos` |
| 14 | 6 funções em `pedido.js` | `listarPedidos`, `adicionarCarrinho`, `deletarCarrinho`, `enviarPedido`, `adicionarLancheAoCarrinho`, `adicionarMontagemLancheAoCarrinho` |
| 15 | Funções adicionais em `pedidos.js` | `getCarrinho`, `getLanches`, `getProdutos`, render functions, `getFidelidade` |
| 16 | API: GET, POST, PUT, DELETE | `fofsway-backend/src/modules/presentation/routes/` — 4 rotas exigidas |
| 17 | Respostas sucesso/erro no backend | Todos controllers: `{ sucesso, mensagem, data }`. `listarPedidos` retorna lista em `data` |
| 18 | Funcionalidade diferenciadora | **Selo Fidelidade**: `Fidelidade` entity + `GET /fidelidade`. Botão "Resgatar com Pontos" no carrinho. Badge "Pago com pontos" no histórico |

## Como executar

```bash
# Terminal 1 — Backend (porta 8080)
cd fofsway-backend
npm install
npm run dev

# Terminal 2 — Frontend (porta 3000)
cd fofsway-frontend
python3 -m http.server 3000
```

Acesse `http://localhost:3000`.
