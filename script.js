document.addEventListener('DOMContentLoaded', () => {

  // Seleciona elementos
  const display = document.getElementById('display');
  const subdisplay = document.getElementById('subdisplay');
  const historyList = document.getElementById('historyList');
  const buttons = document.querySelectorAll('.controls .btn');

  // Estados internos
  let current = '';
  let previous = '';
  let operator = null;
  let isResultShown = false;
  let history = [];

  // Atualiza os dois displays
  function updateDisplay() {
    display.textContent = current || '0';
    subdisplay.textContent = previous ? `${previous} ${operator || ''}` : '';
  }

  // Adiciona número
  function appendNumber(num) {
    if (isResultShown) {
      current = '';
      isResultShown = false;
    }
    if (num === '.' && current.includes('.')) return;
    current = (current === '0' && num !== '.') ? num : current + num;
    updateDisplay();
  }

  // Seleciona operação
  function chooseOp(op) {
    if (!current && !previous) return;
    if (current && previous && operator) compute();

    if (!previous) previous = current || '0';
    operator = op;
    current = '';
    updateDisplay();
  }

  // Calcula resultado
  function compute() {
    const a = parseFloat(previous);
    const b = parseFloat(current);
    if (isNaN(a) || isNaN(b)) return;

    let res;
    switch (operator) {
      case '+': res = a + b; break;
      case '-': res = a - b; break;
      case '*': res = a * b; break;
      case '/':
        if (b === 0) return showError('Erro: divisão por zero');
        res = a / b;
        break;
      default:
        return;
    }

    res = round(res);
    pushHistory(`${a} ${operator} ${b} = ${res}`);

    previous = '';
    operator = null;
    current = String(res);
    isResultShown = true;
    updateDisplay();
  }

  // Arredonda resultados
  function round(n) {
    return Math.round((n + Number.EPSILON) * 1e10) / 1e10;
  }

  // Limpar tudo
  function clearAll() {
    current = '';
    previous = '';
    operator = null;
    isResultShown = false;
    updateDisplay();
  }

  // Apaga último caractere
  function backspace() {
    if (isResultShown) {
      current = '';
      isResultShown = false;
    } else {
      current = current.slice(0, -1);
    }
    updateDisplay();
  }

  // Porcentagem
  function percent() {
    if (!current) return;
    const result = round(parseFloat(current) / 100);
    pushHistory(`${current}% = ${result}`);
    current = String(result);
    isResultShown = true;
    updateDisplay();
  }

  // Raiz quadrada
  function sqrt() {
    const value = current || previous;
    if (!value) return;

    const num = parseFloat(value);
    if (num < 0) return showError('Erro: raiz de número negativo');

    const result = round(Math.sqrt(num));
    pushHistory(`√${num} = ${result}`);

    current = String(result);
    previous = '';
    operator = null;
    isResultShown = true;
    updateDisplay();
  }

  // Exibe erro temporário
  function showError(msg) {
    display.textContent = msg;
    setTimeout(updateDisplay, 1400);
  }

  // Histórico
  function pushHistory(item) {
    history.unshift(item);
    if (history.length > 50) history.pop();
    renderHistory();
  }

  function renderHistory() {
    historyList.innerHTML = '';
    history.forEach(it => {
      const li = document.createElement('li');
      li.textContent = it;

      li.addEventListener('click', () => {
        const match = it.match(/=\s*([\d.\-eE]+)/);
        if (match) {
          current = match[1];
          isResultShown = true;
          updateDisplay();
        }
      });

      historyList.appendChild(li);
    });
  }

  // Eventos dos botões
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const num = btn.dataset.num;
      const op = btn.dataset.op;
      const action = btn.dataset.action;

      if (num !== undefined) return appendNumber(num);
      if (op) return chooseOp(op);

      if (action === 'clear') return clearAll();
      if (action === 'back') return backspace();
      if (action === 'percent') return percent();
      if (action === 'sqrt') return sqrt();
      if (action === 'equals') return compute();
    });
  });

  // Teclado
  window.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.' || e.key === ',') appendNumber('.');
    if (['+', '-', '*', '/'].includes(e.key)) chooseOp(e.key);
    if (e.key === 'Enter') { e.preventDefault(); compute(); }
    if (e.key === 'Backspace') backspace();
    if (e.key === 'Delete') clearAll();
  });

  // Inicialização
  clearAll();
  renderHistory();
});
