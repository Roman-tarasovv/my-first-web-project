// КНОПКА СЧЁТЧИКА
let count = 0;

const clickButton = document.getElementById("myButton");
const clickResult = document.getElementById("result");

clickButton.addEventListener("click", function () {
  count++;
  clickResult.textContent = "Ты нажал на кнопку " + count + " раз(а)";
});


// ===== КАЛЬКУЛЯТОР =====

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const multiply = document.getElementById("multiply");
const divide = document.getElementById("divide");

const calcResult = document.getElementById("calcResult");

// СЛОЖЕНИЕ
plus.addEventListener("click", function () {
  const result = Number(num1.value) + Number(num2.value);
  calcResult.textContent = "Результат: " + result;
});

// ВЫЧИТАНИЕ
minus.addEventListener("click", function () {
  const result = Number(num1.value) - Number(num2.value);
  calcResult.textContent = "Результат: " + result;
});

// УМНОЖЕНИЕ
multiply.addEventListener("click", function () {
  const result = Number(num1.value) * Number(num2.value);
  calcResult.textContent = "Результат: " + result;
});

// ДЕЛЕНИЕ
divide.addEventListener("click", function () {
  if (Number(num2.value) === 0) {
    calcResult.textContent = "❌ На ноль делить нельзя";
  } else {
    const result = Number(num1.value) / Number(num2.value);
    calcResult.textContent = "Результат: " + result;
  }
});
// ===== СПИСОК ДЕЛ =====

const todoInput = document.getElementById("todoInput");
const addTodo = document.getElementById("addTodo");
const todoList = document.getElementById("todoList");

addTodo.addEventListener("click", function () {
  const text = todoInput.value.trim();

  if (text === "") {
    return; // если пусто — ничего не делаем
  }

  const li = document.createElement("li");
  li.textContent = text;

  // по клику помечаем задачу выполненной
  li.addEventListener("click", function () {
    li.classList.toggle("done");
  });

  todoList.appendChild(li);
  todoInput.value = "";
  todoInput.focus();
});