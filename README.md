# 🌿 LUFRUIT — Setup Guide

## Estrutura de Arquivos

```
lufruit/
├── app/
│   ├── _layout.tsx          ← Root layout (Stack)
│   ├── index.tsx            ← Redireciona para /splash
│   ├── splash.tsx           ← Splash animada (Reanimated)
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── login.tsx        ← Tela de login
│   │   └── register.tsx     ← Cadastro + ViaCEP (zod + react-hook-form)
│   ├── (tabs)/
│   │   ├── _layout.tsx      ← Bottom Tab Navigator
│   │   ├── home.tsx         ← Cardápio + macros + AI picks
│   │   ├── cart.tsx         ← Carrinho + checkout + modos de entrega
│   │   └── profile.tsx      ← Perfil + endereço (zod + react-hook-form)
│   └── product/
│       └── [id].tsx         ← Detalhe do produto (modal)
├── constants/
│   ├── theme.ts             ← Cores, espaçamentos (#F9FAF5, #2D3A28, #86A67A)
│   └── mockData.ts          ← Produtos com macros (substitua pela sua API)
├── store/
│   └── cartStore.ts         ← Zustand: carrinho global + macros acumulados
├── app.json                 ← Config Expo
├── babel.config.js          ← Reanimated plugin (obrigatório)
├── package.json
└── tsconfig.json
```

## Instalação

```bash
# 1. Crie o projeto Expo (se ainda não tiver)
npx create-expo-app lufruit --template blank-typescript
cd lufruit

# 2. Copie todos os arquivos deste repositório

# 3. Instale as dependências
npm install

# 4. Inicie no Expo Go / Dev Build
npx expo start
```

## Dependências principais

| Lib | Uso |
|-----|-----|
| `expo-router` | Navegação file-based |
| `react-native-reanimated` | Splash + animações 60fps |
| `zustand` | Carrinho global |
| `react-hook-form` + `zod` | Formulários com validação |
| `@hookform/resolvers` | Integração zod + react-hook-form |

## Próximos passos

1. **API real**: Substitua `mockData.ts` por chamadas ao seu backend NestJS
2. **Autenticação**: Implemente JWT no `login.tsx` (trocar o `setTimeout`)
3. **iFood**: Integre webhook no `cart.tsx` → `handleCheckout()`
4. **Nodemailer**: Dispare e-mail de confirmação no backend ao receber pedido
5. **Maps**: Adicione `expo-location` na opção "Retirada Local"
6. **EAS Build**: `eas build --platform all` para gerar builds de produção

## Paleta de Cores (do documento)

```
Background: #F9FAF5
Primary:    #2D3A28
Accent:     #86A67A
```

---

*Lufruit — Sabor, Saúde e Tecnologia em Perfeita Harmonia.*
