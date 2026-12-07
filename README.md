# Pix Bank Demo — DelPix

> **⚠️ DEMO — Ambiente de testes.** DELPIX é uma moeda virtual, sem valor real, sem dinheiro de verdade e sem ligação com o Pix do Banco Central.

![DEMO](https://img.shields.io/badge/DEMO-test--only-brightgreen)
![Status](https://img.shields.io/badge/status-demo-blue)
![License](https://img.shields.io/badge/license-MIT-green)

**DelPix — Seu Pix. Sem Fronteiras.**

O **Pix Bank Demo** é um banco de testes com moeda virtual própria, a **DELPIX**. Cada usuário cria sua conta, cadastra chaves Pix de recebimento (CPF, e-mail, telefone ou aleatória), emite QR Code no padrão BR Code para receber e envia DELPIX para outros usuários — tudo simulado, para testes futuros.

> **⚠️ DEMO — Test environment.** DELPIX is a virtual currency with no real value, no real money moves here, and there is no connection to Banco Central Pix.

---

## ✨ O que é / What it is

| PT-BR | EN |
|---|---|
| Banco de testes com moeda virtual DELPIX | Test bank with virtual DELPIX currency |
| Chaves Pix por usuário (CPF, e-mail, telefone, aleatória) | Pix keys per user (CPF, email, phone, random) |
| QR Code BR Code com copia e cola | BR Code QR Code with copy-and-paste payload |
| Envio de DELPIX entre usuários, com comprovante | DELPIX transfers between users, with receipt |
| Saldo, extrato e histórico de transações | Balance, statement and transaction history |
| Dados só no navegador (localStorage) | Data only in the browser (localStorage) |

## 🖥️ Demonstração ao vivo / Live demo

![Demonstração ao vivo em loop — DelPix Demo](assets/demo.gif)

*Demonstração ao vivo em loop — DelPix Demo: apresentação → login → dashboard → Enviar Pix → comprovante. Gravada do aplicativo real, mostrando o sistema funcionando como se alguém estivesse usando.*

[▶ Entrar na demonstração — rodar o app local](src/index.html)

A aplicação roda em tempo real. O fluxo demonstrado é:

**Apresentação → Login → Dashboard → Enviar Pix → Comprovante**

1. **Apresentação** — o que é o Pix Bank Demo, recursos e como funciona.
2. **Login** — entre com a conta de demonstração ou crie a sua.
3. **Dashboard** — saldo disponível com gráfico, Enviar Pix, Receber Pix, Meu QR Code, últimas transações e perfil.
4. **Enviar Pix** — informe a chave Pix do destinatário e o valor em DELPIX.
5. **Comprovante** — ID da transação, destinatário, valor e novo saldo.

Conta de demonstração (ambiente de testes):

| Campo | Valor |
|---|---|
| E-mail | `joseu@email.com` |
| Senha | `demo123` |
| Saldo inicial | R$ 2.847,50 DELPIX |

Outras contas de teste já cadastradas: `maria@email.com`, `joao@email.com`, `ana@email.com` (senha `demo123`).

Veja o passo a passo completo em [`docs/demo-flow.md`](docs/demo-flow.md) e a arquitetura em [`docs/architecture.md`](docs/architecture.md).

## 🚀 Como rodar localmente / How to run locally

Não precisa instalar nada. Basta abrir o arquivo no navegador:

```bash
# Opção 1 — abrir direto
open src/index.html        # macOS
xdg-open src/index.html    # Linux
start src\index.html       # Windows

# Opção 2 — servidor local (recomendado)
python3 -m http.server 8000 --directory src
# abra http://localhost:8000
```

> O QR Code usa `api.qrserver.com` para renderizar a imagem a partir do payload BR Code. Sem internet, o payload copia e cola continua funcionando e a tela mostra o aviso.

## 🧪 Testes / Tests

O núcleo lógico (`src/js/app.js`) exporta funções puras testáveis em Node:

```bash
node -e "
const m = require('./src/js/app.js');
console.log(m.buildPixPayload('joseu@email.com', 'Josue Luiz Flores', 'PORTO ALEGRE', 150));
console.log(m.applyTransfer({balance: 500}, {balance: 100}, 150));
"
```

Fluxo manual de teste (no navegador):

1. Abra `src/index.html` → clique em **Entrar na demonstração**.
2. Clique em **Adicionar crédito de teste** → saldo aumenta R$ 500,00.
3. Vá em **Receber Pix** → cadastre uma chave → **Meu QR Code** mostra o QR e o payload BR Code.
4. Vá em **Enviar Pix** → chave `maria@email.com`, valor `100` → comprovante aparece e o saldo cai.
5. Saia e entre como `maria@email.com` / `demo123` → o recebimento de R$ 100,00 está no extrato dela.

## 🏗️ Estrutura / Structure

```
Pix-Bank-Demo/
├── README.md               # Este arquivo (PT+EN)
├── LICENSE                 # MIT
├── CONTRIBUTING.md         # Como contribuir
├── .gitignore
├── docs/
│   ├── architecture.md     # Arquitetura e modelo de dados
│   └── demo-flow.md        # Passo a passo da demonstração ao vivo
└── src/
    ├── index.html          # Apresentação, login e dashboard
    ├── css/style.css       # Tema escuro com verde neon DelPix
    └── js/app.js           # Lógica DEMO (localStorage, BR Code, transferências)
```

## 🔒 Segurança e limites / Security and limits

- **Isto é um DEMO.** Não use para dinheiro real, não conecte contas bancárias e não insira dados reais (CPF, senhas ou e-mails verdadeiros).
- Não há servidor, banco de dados central ou liquidação: as transferências só existem no navegador de quem testa.
- O payload BR Code segue o formato do padrão Pix apenas para fins de demonstração; nenhuma transação é enviada ao Banco Central ou a qualquer instituição.
- Senhas de teste ficam em texto claro no `localStorage` — aceitável num DEMO local, inaceitável num sistema real.

## 🤝 Contribuindo

Veja [`CONTRIBUTING.md`](CONTRIBUTING.md).

## 📄 Licença

MIT — veja [`LICENSE`](LICENSE).
