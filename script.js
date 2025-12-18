const display = document.getElementById('display');
let equation = '';

function updateDisplay() {
  display.value = equation;
}

function safeEval(expr) {
  // Basic safety: only allow digits, operators, parentheses, dot
  if (!/^[0-9+\-*/().\s]*$/.test(expr)) {
    throw new Error('Invalid characters');
  }
  // eslint-disable-next-line no-eval
  return eval(expr);
}

document.querySelectorAll('[data-key]').forEach(btn => {
  btn.addEventListener('click', () => {
    equation += btn.dataset.key;
    updateDisplay();
  });
});

document.querySelectorAll('[data-op]').forEach(btn => {
  btn.addEventListener('click', () => {
    const operators = '+-*/';
    if (equation === '' || !operators.includes(equation.slice(-1))) {
      equation += btn.dataset.op;
      updateDisplay();
    }
  });
});

document.getElementById('dot').addEventListener('click', () => {
  equation += '.';
  updateDisplay();
});

document.getElementById('clear').addEventListener('click', () => {
  equation = '';
  updateDisplay();
});

document.getElementById('back').addEventListener('click', () => {
  equation = equation.slice(0, -1);
  updateDisplay();
});

document.getElementById('pi').addEventListener('click', () => {
  equation += Math.PI.toFixed(8);
  updateDisplay();
});

document.getElementById('sqrt').addEventListener('click', () => {
  // wrap current expression in sqrt
  try {
    const val = safeEval(equation || '0');
    equation = String(Math.sqrt(val));
    updateDisplay();
  } catch (e) {
    alert('Invalid expression');
    equation = '';
    updateDisplay();
  }
});

document.getElementById('equals').addEventListener('click', () => {
  try {
    const result = safeEval(equation);
    equation = String(result);
    updateDisplay();
  } catch (e) {
    alert('Invalid expression');
    equation = '';
    updateDisplay();
  }
});

// keyboard support
window.addEventListener('keydown', (e) => {
  if ((/^[0-9.()]$/).test(e.key)) {
    equation += e.key;
    updateDisplay();
  } else if (e.key === 'Enter') {
    document.getElementById('equals').click();
  } else if (e.key === 'Backspace') {
    document.getElementById('back').click();
  } else if (e.key === 'Escape') {
    document.getElementById('clear').click();
  }
});