# Doações – Frontend (Casa São Domingos Sávio)

Landing page de doações (mural solidário, doação em dinheiro, doação de itens e cadastro de voluntários) em **Next.js (App Router) + TypeScript**, organizada em camadas seguindo **SOLID**.

## Como executar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint       # inclui as regras de dependência entre camadas
npm run typecheck
npm test
```

Requer Node.js 20+.

## Arquitetura

```
src/
├── app/                 # Next.js: layout.tsx e page.tsx (server component)
├── styles/              # base.css e landing.css (ordem de import importa)
├── domain/              # NÚCLEO – não depende de nada
│   ├── entities/        #   MuralBrick, MoneyDonation, ItemDonation, Volunteer
│   ├── repositories/    #   contratos (interfaces) de persistência
│   └── services/        #   regras puras (cor do tijolo, valor final da doação)
├── application/         # CASOS DE USO – dependem só de domain e de ports
│   ├── ports/           #   IdGenerator
│   ├── use-cases/       #   GetMuralBricks, RegisterMoneyDonation, ...
│   └── dependencies.ts  #   o que a UI pode pedir ao sistema
├── infrastructure/      # IMPLEMENTAÇÕES concretas (hoje, em memória)
│   ├── repositories/
│   ├── services/
│   ├── seed/
│   └── container.ts     #   composition root: único lugar que faz `new`
└── presentation/        # UI React
    ├── config/          #   dados de tela (valores, categorias, menu…)
    ├── hooks/           #   lógica de tela (fluxos dos modais, formulário…)
    ├── providers/       #   injeção de dependência via Context
    ├── components/      #   componentes só de renderização
    └── screens/         #   composição da página
```

**Regra de dependência:** `presentation → application → domain` e `infrastructure → application/domain`. O ESLint falha se uma camada interna importar uma externa (veja `eslint.config.mjs`).

### Como cada princípio aparece no código

| Princípio | Onde |
|---|---|
| **S**ingle Responsibility | Componentes só renderizam; hooks cuidam do estado/fluxo; use cases das regras; repositórios da persistência. Modais divididos por etapa. |
| **O**pen/Closed | Categorias de item, formas de entrega, valores, métodos de pagamento e menu são **dados** em `presentation/config`. Adicionar um item não exige mexer em componentes. A cor dos tijolos é uma estratégia (`BrickColorPicker`). |
| **L**iskov | Qualquer implementação de `MuralRepository` & cia. (memória, HTTP…) pode substituir outra sem mudar os use cases. |
| **I**nterface Segregation | `MuralReader` / `MuralWriter` separados; cada repositório tem só o que o seu use case precisa. |
| **D**ependency Inversion | Use cases dependem de interfaces; a UI recebe os use cases por `DependenciesProvider`; só `infrastructure/container.ts` conhece as classes concretas. |

## Receitas

**Ligar a uma API real:** crie, por exemplo, `HttpMuralRepository implements MuralRepository` em `infrastructure/repositories/` e troque a linha correspondente em `infrastructure/container.ts`. Nenhum use case, hook ou componente muda.

**Novo meio de pagamento:** adicione o valor em `PaymentMethod` (`domain/entities/money-donation.ts`) e em `PAYMENT_METHODS` (`presentation/config/money-donation.ts`).

**Nova categoria de item ou forma de entrega:** adicione o id no tipo em `domain/entities/item-donation.ts` e uma entrada em `ITEM_CATEGORIES` / `DELIVERY_METHODS` (`presentation/config/item-donation.ts`).

**Nova regra de cor do mural:** implemente `BrickColorPicker` e injete em `container.ts`.

## Testes

- Use cases e regras de domínio: testes unitários com repositórios em memória.
- `home-screen.test.tsx`: fluxos completos (doar dinheiro, doar itens, voluntário) com Testing Library.
