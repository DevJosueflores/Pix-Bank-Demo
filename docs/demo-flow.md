# Demonstração ao vivo — passo a passo

> **DEMO — ambiente de testes.** Moeda virtual DELPIX, sem valor real, sem dinheiro de verdade e sem ligação com o Pix do Banco Central.

Este é o roteiro da demonstração ao vivo do Pix Bank Demo — a mesma sequência que a animação da página de apresentação simula (como se fosse um vídeo, mas com a aplicação rodando de verdade) e que qualquer pessoa pode repetir no app.

![Demonstração ao vivo em loop — DelPix Demo](../assets/demo.gif)

*O GIF acima foi gravado do aplicativo real (src/index.html) mostrando o fluxo completo em loop.*

## Roteiro

### 1. Apresentação
A página abre com a logo DelPix, o slogan **"Seu Pix. Sem Fronteiras."**, o selo **DEMO** e a lista de recursos: chaves Pix, QR Code, envio de DELPIX, saldo e extrato. Clique em **"Entrar na demonstração"**.

### 2. Login
A tela de login mostra o card **"Bem-vindo ao Del Pix"** com os campos E-mail ou CPF e Senha.

- **Conta de demonstração:** e-mail `joseu@email.com`, senha `demo123`.
- Ou clique em **"Cadastre-se agora"** e crie a sua própria conta de teste.
- Clique em **Entrar**.

### 3. Dashboard
O dashboard abre com:

- **Saldo Disponível:** R$ 2.847,50 DELPIX, com gráfico de linha verde subindo e "+12,5% em relação ao mês anterior".
- **Ações:** Enviar Pix, Receber Pix, Meu QR Code, Adicionar crédito de teste.
- **Últimas Transações:** envio para Maria Silva (R$ 150,00), recebimento de João Pereira (R$ 320,00), envio ao Mercado Livre (R$ 79,90), recebimento de Ana Costa (R$ 500,00).
- **Seu Perfil:** nome, e-mail, chave Pix e tipo de chave.

### 4. Receber Pix (QR Code)
1. Clique em **Receber Pix**.
2. Escolha o tipo de chave (e-mail, CPF, telefone ou aleatória) e cadastre.
3. Clique em **Meu QR Code**: o QR Code BR Code aparece com o payload copia e cola. Escanear esse QR em um app real **não** move dinheiro — é apenas o formato do padrão, em ambiente DEMO.

### 5. Enviar Pix
1. Clique em **Enviar Pix**.
2. Chave do destinatário: `maria@email.com` (a lista sugere as contas de teste).
3. Valor: `100,00` DELPIX. Descrição: `Pagamento de teste`.
4. Clique em **Enviar DELPIX** → o comprovante aparece com ID (`DELPIX-...`), destinatário, valor e novo saldo (R$ 2.747,50).

### 6. Conferir do outro lado
1. Saia e entre como `maria@email.com` / `demo123`.
2. O recebimento de R$ 100,00 DELPIX está no extrato dela, com o mesmo ID de transação.

## Animação da apresentação

A seção **"Demonstração ao vivo"** da página de apresentação reproduz esse roteiro em loop, com cursor animado, fases (Entrada → Login → Dashboard → Enviar Pix → Comprovante), play/pausa e o botão **"Entrar na demonstração real"**, que leva ao login de verdade. Nenhum conteúdo de exemplo de terceiros é copiado — só o formato de prévia ao vivo.
