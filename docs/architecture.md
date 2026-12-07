# Arquitetura — Pix Bank Demo (DelPix)

> **DEMO — ambiente de testes.** Moeda virtual DELPIX, sem valor real, sem dinheiro de verdade e sem ligação com o Pix do Banco Central.

## Visão geral

O Pix Bank Demo é uma aplicação **estática, client-side only**. Não há servidor, banco de dados central nem liquidação. Tudo roda no navegador do usuário e os dados ficam em `localStorage` (chave `delpix-demo-v1`).

```
┌─────────────────────────────────────────────────┐
│ Navegador                                       │
│  ┌────────────┐  ┌──────────┐  ┌──────────────┐  │
│  │ index.html │→ │ app.js   │→ │ localStorage │  │
│  │ (telas)    │  │ (regras) │  │ (dados DEMO) │  │
│  └────────────┘  └──────────┘  └──────────────┘  │
│        │ QR Code via api.qrserver.com (imagem)  │
└─────────────────────────────────────────────────┘
```

A versão hospedada (artefato Muse `pix-bank`) tem a mesma interface e os mesmos fluxos, com persistência no servidor do artefato. Este repositório contém a versão estática equivalente, para rodar localmente sem nenhuma dependência de servidor.

## Telas

| Tela | Função |
|---|---|
| Apresentação | Hero DelPix, slogan, recursos, como funciona, botões de entrada |
| Login | E-mail/CPF + senha (DEMO), entrar com QR Code, cadastro |
| Cadastro | Cria conta de teste (nome, e-mail, senha) |
| Dashboard | Saldo com gráfico, ações, últimas transações, perfil |
| Enviar Pix | Chave do destinatário + valor + descrição → comprovante |
| Receber Pix | Cadastro de chaves Pix (CPF, e-mail, telefone, aleatória) |
| Meu QR Code | QR Code BR Code + payload copia e cola |
| Histórico | Extrato completo de transações |
| Perfil / Configurações | Dados da conta, redefinição do DEMO |

## Modelo de dados

```js
state = {
  accounts: [
    {
      id: "u-demo",
      name: "Josué Luiz Flores",
      email: "joseu@email.com",
      password: "demo123",            // DEMO: texto claro, só local
      balance: 2847.50,               // DELPIX (virtual)
      keys: [{ type: "email", value: "joseu@email.com" }],
      transactions: [
        { id: "tx-1", kind: "out", label: "Envio de Pix",
          peer: "Maria Silva", amount: 150.00, date: "07/12/2026 • 11:45" }
      ]
    }
  ]
}
```

- **accounts** — contas de teste. As sementes incluem Josué (saldo inicial R$ 2.847,50), Maria Silva, João Pereira e Ana Costa.
- **keys** — chaves Pix de recebimento. A resolução de destinatário é por igualdade exata da chave (ou do e-mail).
- **transactions** — espelhadas nos dois lados: o remetente registra `kind: "out"` e o destinatário `kind: "in"`, com o mesmo ID de transação (`DELPIX-...`).

## Regras de transferência (`applyTransfer`, pura e testável)

1. Destinatário precisa existir (chave encontrada).
2. Valor precisa ser maior que zero.
3. Saldo do remetente precisa cobrir o valor.
4. Saldos são atualizados com 2 casas decimais; a transação é registrada nos dois extratos.

Não há taxa, limite, liquidação externa ou confirmação assíncrona — a transferência é atômica no `localStorage`.

## Payload BR Code (Pix)

O QR Code segue o formato EMV do padrão Pix, apenas para demonstração:

```
00 02 01            Payload Format Indicator
26 <GUI>            Merchant Account Information
  00 14 BR.GOV.BCB.PIX
  01 <chave Pix>
52 04 0000          Merchant Category Code
53 03 986           Moeda (BRL)
54 <valor>          Valor (opcional)
58 02 BR            País
59 <nome>           Nome do recebedor (até 25)
60 <cidade>         Cidade (até 15)
62 <05 DEMO***>     Informações adicionais
63 04 <CRC16>       CRC16-CCITT (0xFFFF, polinômio 0x1021)
```

O CRC16 é calculado em `src/js/app.js` (`crc16()`), e o payload é montado por `buildPixPayload()`. A imagem do QR é renderizada por `api.qrserver.com` a partir do payload; sem internet, o payload copia e cola continua disponível.

## Design

Tema escuro quase preto (`#050807`) com verde neon DelPix (`#00e676`), logo "D" em degradê verde, globo digital pontilhado na tela de login/apresentação, card de saldo com gráfico de linha, sidebar com menu completo e banner **DEMO** fixo no topo de todas as telas.

## Limites conhecidos

- Sem autenticação real, sem criptografia de senhas, sem servidor.
- Sem persistência entre navegadores/dispositivos.
- O QR Code depende de serviço externo para a imagem (o payload é local).
- Não é, e nunca será, um meio de pagamento real.
