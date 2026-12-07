/* Pix Bank Demo — DelPix
 * DEMO ONLY: virtual DELPIX currency, localStorage only, no real money,
 * no connection to Banco Central Pix. All data stays in the browser.
 */
'use strict';

/* ---------- Pure helpers (testable in Node) ---------- */
function crc16(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function emv(id, value) {
  return id + String(value.length).padStart(2, '0') + value;
}

/* BR Code (EMV) Pix payload — demo format, same structure as the real standard. */
function buildPixPayload(key, name, city, amount) {
  const gui = emv('00', 'BR.GOV.BCB.PIX') + emv('01', key);
  let payload = emv('00', '01') + emv('26', gui) + emv('52', '0000') + emv('53', '986');
  if (amount && amount > 0) payload += emv('54', amount.toFixed(2));
  payload += emv('58', 'BR') + emv('59', (name || 'DEMO').slice(0, 25)) + emv('60', (city || 'PORTO ALEGRE').slice(0, 15)) + emv('62', emv('05', 'DEMO***'));
  payload += '6304';
  return payload + crc16(payload);
}

function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function initials(name) {
  return (name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

/* Pure transfer: returns new balances or an error string. */
function applyTransfer(sender, receiver, amount) {
  if (!receiver) return { error: 'Chave Pix não encontrada (DEMO).' };
  if (!(amount > 0)) return { error: 'Informe um valor maior que zero.' };
  if (sender.balance < amount) return { error: 'Saldo insuficiente (DEMO).' };
  return {
    senderBalance: +(sender.balance - amount).toFixed(2),
    receiverBalance: +(receiver.balance + amount).toFixed(2),
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { crc16, emv, buildPixPayload, formatBRL, initials, applyTransfer };
}

/* ---------- Browser app ---------- */
if (typeof window !== 'undefined') {
  const LS_KEY = 'delpix-demo-v1';
  let state = loadState();
  let currentUser = null;
  let balanceHidden = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* corrupted demo data: reseed */ }
    return seedState();
  }
  function saveState() { localStorage.setItem(LS_KEY, JSON.stringify(state)); }

  function seedState() {
    const demo = {
      id: 'u-demo', name: 'Josué Luiz Flores', email: 'joseu@email.com', password: 'demo123',
      balance: 2847.50,
      keys: [{ type: 'email', value: 'joseu@email.com' }],
      transactions: [
        { id: 'tx-1', kind: 'out', label: 'Envio de Pix', peer: 'Maria Silva', amount: 150.00, date: '07/12/2026 • 11:45' },
        { id: 'tx-2', kind: 'in', label: 'Recebimento de Pix', peer: 'João Pereira', amount: 320.00, date: '07/12/2026 • 10:32' },
        { id: 'tx-3', kind: 'out', label: 'Envio de Pix', peer: 'Mercado Livre', amount: 79.90, date: '06/12/2026 • 17:20' },
        { id: 'tx-4', kind: 'in', label: 'Recebimento de Pix', peer: 'Ana Costa', amount: 500.00, date: '06/12/2026 • 14:18' },
      ],
    };
    return {
      accounts: [
        demo,
        { id: 'u-maria', name: 'Maria Silva', email: 'maria@email.com', password: 'demo123', balance: 1200.00, keys: [{ type: 'email', value: 'maria@email.com' }], transactions: [] },
        { id: 'u-joao', name: 'João Pereira', email: 'joao@email.com', password: 'demo123', balance: 850.00, keys: [{ type: 'email', value: 'joao@email.com' }], transactions: [] },
        { id: 'u-ana', name: 'Ana Costa', email: 'ana@email.com', password: 'demo123', balance: 640.00, keys: [{ type: 'email', value: 'ana@email.com' }], transactions: [] },
      ],
    };
  }

  function findAccountByKey(key) {
    const k = (key || '').trim().toLowerCase();
    return state.accounts.find(a => a.keys.some(x => x.value.toLowerCase() === k))
      || state.accounts.find(a => a.email.toLowerCase() === k);
  }
  function nowLabel() {
    return new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', ' •');
  }

  window.showScreen = function (id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    window.scrollTo(0, 0);
  };
  window.demoAlert = function (msg) { alert(msg + '\n\nAmbiente DEMO — nada real acontece aqui.'); return false; };
  window.togglePassword = function (id, btn) {
    const el = document.getElementById(id);
    el.type = el.type === 'password' ? 'text' : 'password';
    btn.textContent = el.type === 'password' ? '👁' : '🙈';
  };
  window.enterDemo = function () {
    currentUser = state.accounts[0];
    renderDashboard();
    showScreen('dashboard');
  };
  window.doLogin = function () {
    const id = document.getElementById('login-id').value.trim().toLowerCase();
    const pass = document.getElementById('login-pass').value;
    const err = document.getElementById('login-error');
    const acc = state.accounts.find(a => a.email.toLowerCase() === id || a.keys.some(k => k.value.toLowerCase() === id));
    if (!acc || acc.password !== pass) {
      err.textContent = 'Conta ou senha inválida (DEMO). Use a conta de demonstração: joseu@email.com / demo123';
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');
    currentUser = acc;
    renderDashboard();
    showScreen('dashboard');
  };
  window.doRegister = function () {
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const pass = document.getElementById('reg-pass').value;
    const err = document.getElementById('reg-error');
    if (!name || !email || !pass) { err.textContent = 'Preencha nome, e-mail e senha.'; err.classList.remove('hidden'); return; }
    if (state.accounts.some(a => a.email === email)) { err.textContent = 'Este e-mail já existe no ambiente DEMO.'; err.classList.remove('hidden'); return; }
    const acc = { id: 'u-' + Date.now(), name, email, password: pass, balance: 0, keys: [{ type: 'email', value: email }], transactions: [] };
    state.accounts.push(acc); saveState();
    currentUser = acc;
    renderDashboard();
    showScreen('dashboard');
  };
  window.logout = function () { currentUser = null; showScreen('login'); };
  window.switchView = function (view, btn) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById('view-' + view).classList.remove('hidden');
    document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.remove('active'));
    if (btn) btn.classList.add('active');
    else { const n = document.querySelector('.nav-item[data-view="' + view + '"]'); if (n) n.classList.add('active'); }
    if (view === 'qrcode') renderQR();
    if (view === 'history') renderTxList(document.getElementById('tx-list-full'), true);
  };
  window.toggleBalance = function () {
    balanceHidden = !balanceHidden;
    document.getElementById('balance').textContent = balanceHidden ? 'R$ ••••••' : formatBRL(currentUser.balance);
  };
  window.addTestCredit = function () {
    currentUser.balance = +(currentUser.balance + 500).toFixed(2);
    currentUser.transactions.unshift({ id: 'tx-' + Date.now(), kind: 'in', label: 'Crédito de teste', peer: 'Banco DEMO', amount: 500, date: nowLabel() });
    saveState(); renderDashboard();
    alert('Crédito de teste de R$ 500,00 DELPIX adicionado (DEMO).');
  };
  window.addPixKey = function () {
    const type = document.getElementById('key-type').value;
    let value = document.getElementById('key-value').value.trim();
    const err = document.getElementById('key-error');
    if (type === 'random' && !value) value = 'delpix-' + Math.random().toString(36).slice(2, 10) + '@delpix.demo';
    if (!value) { err.textContent = 'Informe o valor da chave.'; err.classList.remove('hidden'); return; }
    if (currentUser.keys.some(k => k.value.toLowerCase() === value.toLowerCase())) { err.textContent = 'Esta chave já está cadastrada.'; err.classList.remove('hidden'); return; }
    err.classList.add('hidden');
    currentUser.keys.push({ type, value }); saveState(); renderDashboard();
    switchView('qrcode');
  };
  window.renderQR = function () {
    const sel = document.getElementById('qr-key-select');
    const key = sel.value;
    const amount = parseFloat(document.getElementById('qr-amount').value) || 0;
    const payload = buildPixPayload(key, currentUser.name, 'PORTO ALEGRE', amount);
    document.getElementById('qr-payload').value = payload;
    const box = document.getElementById('qr-box');
    const url = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(payload);
    box.innerHTML = '<img src="' + url + '" alt="QR Code Pix DEMO" onerror="this.outerHTML=\'<p>QR Code indisponível offline — use o copia e cola abaixo.</p>\'">';
  };
  window.copyPayload = function () {
    const ta = document.getElementById('qr-payload');
    ta.select();
    if (navigator.clipboard) navigator.clipboard.writeText(ta.value);
    else document.execCommand('copy');
    alert('Payload BR Code copiado (DEMO).');
  };
  window.doSend = function () {
    const key = document.getElementById('send-key').value.trim();
    const amount = parseFloat(document.getElementById('send-amount').value);
    const desc = document.getElementById('send-desc').value.trim() || 'Envio de Pix';
    const err = document.getElementById('send-error');
    const receiver = findAccountByKey(key);
    const res = applyTransfer(currentUser, receiver, amount);
    if (res.error) { err.textContent = res.error; err.classList.remove('hidden'); return; }
    err.classList.add('hidden');
    currentUser.balance = res.senderBalance;
    receiver.balance = res.receiverBalance;
    const txId = 'DELPIX-' + Date.now().toString(36).toUpperCase();
    currentUser.transactions.unshift({ id: txId, kind: 'out', label: desc, peer: receiver.name, amount, date: nowLabel() });
    receiver.transactions.unshift({ id: txId, kind: 'in', label: desc, peer: currentUser.name, amount, date: nowLabel() });
    saveState(); renderDashboard();
    const r = document.getElementById('receipt');
    r.innerHTML = '<h4>✅ Comprovante DEMO</h4><p>ID: <strong>' + txId + '</strong></p><p>Para: <strong>' + receiver.name + '</strong> (' + key + ')</p><p>Valor: <strong>' + formatBRL(amount) + ' DELPIX</strong></p><p>Novo saldo: <strong>' + formatBRL(currentUser.balance) + '</strong></p><p class="muted">Moeda virtual de testes — sem valor real.</p>';
    r.classList.remove('hidden');
  };
  window.resetDemo = function () {
    if (!confirm('Redefinir todos os dados DEMO para o estado inicial?')) return;
    localStorage.removeItem(LS_KEY);
    state = seedState(); saveState();
    currentUser = state.accounts[0];
    renderDashboard();
  };

  function renderTxList(el, full) {
    if (!el) return;
    const list = full ? currentUser.transactions : currentUser.transactions.slice(0, 4);
    el.innerHTML = list.length ? list.map(t =>
      '<li><span>' + (t.kind === 'in' ? '⬇' : '⬆') + ' <strong>' + t.label + '</strong><br><small class="muted">' + (t.kind === 'in' ? 'De: ' : 'Para: ') + t.peer + '</small></span><span class="' + (t.kind === 'in' ? 'tx-in' : 'tx-out') + '">' + (t.kind === 'in' ? '+' : '−') + formatBRL(t.amount) + '<br><small class="muted">' + t.date + '</small></span></li>'
    ).join('') : '<li class="muted">Nenhuma transação ainda.</li>';
  }

  function drawChart() {
    const c = document.getElementById('chart');
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const pts = [2100, 2250, 2180, 2400, 2350, 2600, 2847];
    ctx.strokeStyle = '#00e676'; ctx.lineWidth = 3; ctx.beginPath();
    pts.forEach((p, i) => {
      const x = 10 + (i * (c.width - 20)) / (pts.length - 1);
      const y = c.height - 10 - ((p - 2000) / 1000) * (c.height - 20);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.stroke();
  }

  function renderDashboard() {
    document.getElementById('top-name').textContent = currentUser.name;
    document.getElementById('top-email').textContent = currentUser.email;
    document.getElementById('top-avatar').textContent = initials(currentUser.name);
    document.getElementById('profile-avatar').textContent = initials(currentUser.name);
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-name-2').textContent = currentUser.name;
    document.getElementById('profile-email-2').textContent = currentUser.email;
    document.getElementById('profile-balance').textContent = formatBRL(currentUser.balance);
    const key = currentUser.keys[0];
    document.getElementById('profile-key').textContent = key ? key.value : '—';
    document.getElementById('profile-key-type').textContent = key ? key.type : '—';
    document.getElementById('balance').textContent = formatBRL(currentUser.balance);
    renderTxList(document.getElementById('tx-list'), false);
    renderTxList(document.getElementById('tx-list-full'), true);
    const kl = document.getElementById('key-list');
    kl.innerHTML = currentUser.keys.map(k => '<li><strong>' + k.type + '</strong>: ' + k.value + '</li>').join('');
    const sel = document.getElementById('qr-key-select');
    sel.innerHTML = currentUser.keys.map(k => '<option value="' + k.value + '">' + k.value + ' (' + k.type + ')</option>').join('');
    const dl = document.getElementById('known-keys');
    dl.innerHTML = state.accounts.filter(a => a.id !== currentUser.id).flatMap(a => a.keys.map(k => '<option value="' + k.value + '">')).join('');
    drawChart();
  }

  // Start on the presentation screen.
  showScreen('presentation');
}
