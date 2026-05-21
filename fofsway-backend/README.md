# Fofsway Backend

API REST do sistema de comandas da rede de lanchonetes Fofsway. Implementado com **Express.js** em arquitetura de camadas (Domain, Application, Infrastructure, Presentation).

## Tecnologias

- **Node.js** + **Express 5** (requisito #2)
- **cors** para permitir chamadas cross-origin do frontend
- Dados mockados em JSON (`data/`) e persistência em memória (`Map`)

## Como executar

```bash
npm install
npm run dev
```

Servidor roda em `http://localhost:8080`.

---

## Requisitos atendidos

### Requisito #11 — Um carrinho por cliente

O backend identifica clientes via header `x-usuario-id` (UUID persistido no `localStorage` do frontend). Cada UUID possui um único carrinho associado, armazenado em um `Map` em memória.

```
fofsway-backend/src/modules/infrastructure/repositories/carrinho.repository.js
```

```js
const carrinhos = new Map();

class CarrinhoRepository extends ICarrinhoRepository {
  obterPorUsuarioId(usuarioId) { return carrinhos.get(usuarioId); }
  criarCarrinho(usuarioId) {
    const carrinho = new Carrinho(usuarioId);
    carrinhos.set(usuarioId, carrinho);
    return carrinho;
  }
  // ...
}
```

---

### Requisito #16 — API simulando backend com 4 rotas

#### `GET /pedidos` — listarPedidos

```js
// fofsway-backend/src/modules/presentation/routes/pedido.route.js
router.get('/', listarPedidos);
```

Retorna todos os pedidos realizados.

#### `POST /carrinho` — adicionarCarrinho

```js
// fofsway-backend/src/modules/presentation/routes/carrinho.route.js
router.post('/', adicionarCarrinho);
```

Aceita dois formatos de body:
- Lanche pré-definido: `{ lancheId: 1, quantidade: 2 }`
- Lanche montado: `{ ingredientes: [...], quantidade: 1 }`

#### `PUT /pedidos` — enviarPedido

```js
// fofsway-backend/src/modules/presentation/routes/pedido.route.js
router.put('/', enviarPedido);
```

Converte o carrinho atual em pedido. Body: `{ cliente: "Nome", resgatarPontos: false }`.

#### `DELETE /carrinho` — deletarCarrinho

```js
// fofsway-backend/src/modules/presentation/routes/carrinho.route.js
router.delete('/', limparCarrinho);
```

Esvazia todos os itens do carrinho do cliente.

---

### Requisito #17 — Respostas padronizadas (sucesso/erro)

Todos os controllers retornam respostas no formato `{ sucesso, mensagem, data }`. Erros HTTP são tratados via classe `HttpException` com status code apropriado.

```
fofsway-backend/src/modules/presentation/controllers/pedido.controller.js
```

```js
function enviarPedido(req, res) {
  try {
    const { cliente, resgatarPontos } = req.body || {};
    const data = pedidoService.enviarPedido(
      req.headers['x-usuario-id'], cliente, resgatarPontos
    );
    res.json({ sucesso: true, mensagem: 'Pedido enviado com sucesso', data });
  } catch (erro) {
    if (erro instanceof HttpException) {
      return res.status(erro.statusCode).json({ sucesso: false, mensagem: erro.message });
    }
    res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
  }
}
```

**Exemplo de resposta de sucesso (`GET /pedidos`):**
```json
{
  "sucesso": true,
  "data": [
    {
      "id": "a1b2c3d4-...",
      "cliente": "João",
      "itens": [
        {
          "id": "e5f6g7h8-...",
          "tipo": "Lanche",
          "quantidade": 2,
          "subtotal": 57.80,
          "lancheId": 1,
          "lancheNome": "FofFrango Club",
          "lanchePreco": 28.90
        }
      ],
      "total": 57.80,
      "data": "2026-05-21T...",
      "detalhes": null
    }
  ]
}
```

**Exemplo de resposta de erro:**
```json
{
  "sucesso": false,
  "mensagem": "Carrinho está vazio"
}
```

---

### Requisito #18 — Selo Fidelidade (funcionalidade diferenciadora)

A cada pedido normal o cliente ganha **1 ponto**. A cada **5 pontos**, pode resgatar um pedido grátis. Pedidos resgatados são marcados com `detalhes: "Pago com pontos de fidelidade"` e não geram novos pontos.

**Entidade de domínio:**
```
fofsway-backend/src/modules/domain/entities/fidelidade.entity.js
```

```js
class Fidelidade {
  constructor(usuarioId) {
    this.usuarioId = usuarioId;
    this.pontos = 0;
    this.resgatados = 0;
  }

  adicionarPontos(qtd) { this.pontos += qtd; }
  podeResgatar() { return this.pontos >= 5; }

  resgatar() {
    if (!this.podeResgatar()) throw new Error('Pontos insuficientes para resgate');
    this.pontos -= 5;
    this.resgatados++;
  }

  faltamParaPremio() { return 5 - (this.pontos % 5); }
}
```

**Lógica no PedidoService:**
```
fofsway-backend/src/modules/application/services/pedido.service.js
```

```js
enviarPedido(usuarioId, cliente, resgatarPontos = false) {
  // ...
  if (resgatarPontos) {
    this.fidelidadeService.resgatar(usuarioId);  // consome 5 pontos
  }

  const pedido = new Pedido({
    cliente: cliente.trim(),
    itens,
    detalhes: resgatarPontos ? 'Pago com pontos de fidelidade' : null
  });

  this.pedidoRepository.salvar(pedido);

  if (!resgatarPontos) {
    this.fidelidadeService.adicionarPontos(usuarioId, 1);  // +1 ponto
  }
  // ...
}
```

**Endpoint de consulta:**
```
GET /fidelidade  →  { sucesso: true, data: { pontos, resgatados, faltamParaPremio } }
```

---

### Requisito #14 — Validações de negócio no backend

O backend também aplica as validações para garantir integridade, mesmo que o frontend já valide:

| Validação | Onde |
|-----------|------|
| Quantidade > 0 | `ItemCarrinho` entity: `quantidade <= 0` lança erro |
| Itens obrigatórios preenchidos | `MontagemLanche.vo.js`: `validar()` verifica cada categoria obrigatória |
| Apenas 1 item por categoria obrigatória | `MontagemLanche.vo.js`: `selecionados.length > 1` lança erro |
| Carrinho não vazio ao enviar | `PedidoService.enviarPedido`: `carrinho.getItens().length === 0` |
| Nome do cliente obrigatório | `Pedido` entity: `!cliente` lança erro |

---

## Estrutura do projeto

```
fofsway-backend/
├── app.js                          # Configuração do Express + rotas
├── server.js                       # Entry point (porta 8080)
├── data/
│   ├── lanches.json                # 3 lanches pré-definidos
│   └── produtos.json               # 18 ingredientes (obrigatórios, adicionais, temperos)
└── src/
    ├── core/
    │   └── exceptions/
    │       └── http.exception.js    # Classe de erro HTTP customizada
    └── modules/
        ├── domain/                  # Entidades, VOs, interfaces de repositório
        │   ├── entities/
        │   ├── repositories/
        │   └── value-objects/
        ├── application/             # Services (regras de negócio) + DTOs
        │   ├── dto/
        │   └── services/
        ├── infrastructure/          # Implementações concretas (in-memory + JSON)
        │   ├── datas/
        │   └── repositories/
        └── presentation/            # Controllers + rotas Express
            ├── controllers/
            └── routes/
```

## Endpoints completos

| Método | Rota | Header | Body | Resposta |
|--------|------|--------|------|----------|
| `GET` | `/lanches` | — | — | Lista de lanches |
| `GET` | `/lanches/:id` | — | — | Um lanche |
| `GET` | `/produtos` | — | — | Ingredientes agrupados |
| `GET` | `/produtos/:id` | — | — | Um produto |
| `GET` | `/carrinho` | `x-usuario-id` | — | Carrinho atual |
| `POST` | `/carrinho` | `x-usuario-id` | `{ lancheId, quantidade }` ou `{ ingredientes, quantidade }` | Carrinho atualizado |
| `DELETE` | `/carrinho` | `x-usuario-id` | — | Carrinho esvaziado |
| `GET` | `/pedidos` | — | — | Histórico de pedidos |
| `PUT` | `/pedidos` | `x-usuario-id` | `{ cliente, resgatarPontos }` | Pedido criado |
| `GET` | `/fidelidade` | `x-usuario-id` | — | Pontos de fidelidade |
