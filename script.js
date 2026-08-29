//Coloco os comentarios para facilitar o entendimento e para o meu treino do codigo


// Armazena a expressao digitada
let expression = "";

// Indica se o proximo digito deve iniciar uma nova expressao
// (apos pressionar "=")
let newExpression = false;

/**
 * Adiciona um caractere a expressao.
 * @param {string} value - Valor a ser adicionado
 */
function appendToExpression(value) {
  // Apos calcular, qualquer numero comeca uma nova expressao
  if (newExpression) {
    // Se o usuario digitar um operador logo apos "=",continua com o resultado anterior
    if (["+", "-", "*", "/", "%"].includes(value)) {
      newExpression = false;
    } else {
      expression = "";
      newExpression = false;
    }
  }

  // Impede dois operadores consecutivos (porque tive um bug nisso)
  const operators = ["+", "-", "*", "/", "%"];
  const lastChar = expression.slice(-1);
  if (operators.includes(value) && operators.includes(lastChar)) {
    // Substitui o operador anterior pelo novo
    expression = expression.slice(0, -1);
  }

  // Impede ponto duplo no mesmo numero
  if (value === ".") {
    // Pega o ultimo segmento numerico
    const parts = expression.split(/[\+\-\*\/\%]/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes(".")) return;
    // Garante que comeca com "0." se o campo estiver vazio
    if (lastPart === "") {
      expression += "0";
    }
  }

  expression += value;
  updateDisplay();
}

/**
 * Realiza o calculo da expressao e exibe o resultado
 */
function calculate() {
  if (expression === "") return;

  try {
    // Substitui os simbolos visuais pelos operadores JS
    const sanitized = expression
      .replace(/[x]/g, "*")
      .replace(/[]/g, "/");

    const result = eval(sanitized);

    // Trata divisao por zero e resultados invalidos
    if (!isFinite(result)) {
      showError("Erro: div por 0");
      return;
    }

    // Exibe a expressao acima e o resultado abaixo
    document.getElementById("expression").textContent = formatExpression(expression) + " =";
    document.getElementById("result").textContent = formatNumber(result);

    // Salva o resultado como ponto de partida para a proxima operacao
    expression = String(result);
    newExpression = true;
  } catch (e) {
    showError("Expressao invalida");
  }
}

/**
 * Funcao que limpa tudo (C)
 */
function clearAll() {
  expression = "";
  newExpression = false;
  document.getElementById("expression").textContent = "";
  document.getElementById("result").textContent = "0";
}

/**
 * Funcxao que paga o ultimo caractere digitado (CE)
 */
function clearEntry() {
  if (newExpression) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  updateDisplay();
}

/**
 * Atualiza o display com a expressao atual
 */
function updateDisplay() {
  const resultEl = document.getElementById("result");
  const expressionEl = document.getElementById("expression");

  expressionEl.textContent = "";
  resultEl.textContent = expression === "" ? "0" : formatExpression(expression);

  // Reduz a fonte se o numero for muito grande (erro layout)
  resultEl.style.fontSize = expression.length > 10 ? "22px" : "36px";
}

/**
 * Formata a expressao substituindo operadores JS pelos simbolos visuais
 * @param {string} expr
 * @returns {string}
 */
function formatExpression(expr) {
  return expr
    .replace(/\*/g, " x ")
    .replace(/\//g, " / ")
    .replace(/\+/g, " + ")
    .replace(/-/g, " - ")
    .replace(/%/g, " % ");
}

/**
 * Formata o numero de resultado (limita casas decimais)
 * @param {number} num
 * @returns {string}
 */
function formatNumber(num) {
  // Limita a 10 casas decimais e remove zeros a direita
  return parseFloat(num.toFixed(10)).toString();
}

/**
 * Exibe uma mensagem de erro no display.
 * @param {string} msg
 */
function showError(msg) {
  document.getElementById("expression").textContent = expression;
  document.getElementById("result").textContent = msg;
  expression = "";
  newExpression = false;
}

// Suporte ao teclado
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (key >= "0" && key <= "9") appendToExpression(key);
  else if (key === "+") appendToExpression("+");
  else if (key === "-") appendToExpression("-");
  else if (key === "*") appendToExpression("*");
  else if (key === "/") {
    event.preventDefault();
    appendToExpression("/");
  } else if (key === "%") appendToExpression("%");
  else if (key === ".") appendToExpression(".");
  else if (key === "Enter" || key === "=") calculate();
  else if (key === "Backspace") clearEntry();
  else if (key === "Escape") clearAll();
});
