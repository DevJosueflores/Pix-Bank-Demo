# Contribuindo — Pix Bank Demo

> **DEMO — ambiente de testes.** Este projeto simula um banco com moeda virtual DELPIX. Não mova dinheiro real, não conecte contas bancárias e não insira dados reais.

## Como contribuir

1. Faça um fork do repositório.
2. Crie uma branch por mudança: `git checkout -b feat/minha-melhoria`.
3. Faça commits pequenos e descritivos, em português ou inglês.
4. Teste o fluxo manual descrito no `README.md` (seção Testes) antes de enviar.
5. Abra um Pull Request descrevendo o que mudou e como foi testado.

## Regras

- **Nunca** remova o selo DEMO nem o aviso de ambiente de testes.
- **Nunca** adicione integração com Pix real, bancos ou meios de pagamento.
- **Nunca** envie dados reais (CPF, senhas, e-mails verdadeiros) em issues, PRs ou commits.
- Mantenha a estrutura por pastas (`src/`, `docs/`), o tema escuro com verde neon e o padrão PT+EN no README.
- Código client-side apenas: sem servidor, sem dependências de build.

## Testes

```bash
# Funções puras (CRC16, payload BR Code, transferência)
node -e "
const m = require('./src/js/app.js');
console.log(m.buildPixPayload('joseu@email.com', 'Josue Luiz Flores', 'PORTO ALEGRE', 150));
console.log(m.applyTransfer({balance: 500}, {balance: 100}, 150));
"

# Fluxo no navegador: abra src/index.html e siga o README (seção Testes).
```
