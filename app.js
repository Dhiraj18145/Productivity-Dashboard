const THEME_KEY = "prodDashTheme";
const TODOS_KEY = "prodDashTodos";
const NOTES_KEY = "prodDashNotes";

// ==== Theme ====
const toggleThemeBtn = document.getElementById("toggleThemeBtn");
function loadTheme() {
if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark");
}
}
function toggleTheme() {
document.body.classList.toggle("dark");
localStorage.setItem(
    THEME_KEY,
    document.body.classList.contains("dark") ? "dark" : "light"
);
}
toggleThemeBtn.addEventListener("click", toggleTheme);
loadTheme();

// ==== To-Do ====
const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem(TODOS_KEY) || "[]");

function renderTodos() {
todoList.innerHTML = "";
todos.forEach((t, idx) => {
    const li = document.createElement("li");
    li.textContent = t.text;
    if (t.done) li.classList.add("done");

    const actions = document.createElement("div");
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = t.done ? "Undo" : "Done";
    toggleBtn.className = "btn";
    toggleBtn.onclick = () => {
    todos[idx].done = !todos[idx].done;
    saveTodos();
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.className = "btn";
    delBtn.onclick = () => {
    todos.splice(idx, 1);
    saveTodos();
    };

    actions.append(toggleBtn, delBtn);
    li.appendChild(actions);
    todoList.appendChild(li);
});
}
function saveTodos() {
localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
renderTodos();
}
addTodoBtn.onclick = () => {
if (!todoInput.value.trim()) return;
todos.push({ text: todoInput.value.trim(), done: false });
todoInput.value = "";
saveTodos();
};
renderTodos();

// ==== Pomodoro Timer ====
const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startTimer");
const resetBtn = document.getElementById("resetTimer");

let timeLeft = 25 * 60; // 25 min
let timer = null;

function updateTimerDisplay() {
const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
const s = String(timeLeft % 60).padStart(2, "0");
timerDisplay.textContent = `${m}:${s}`;
}
function startTimer() {
if (timer) return;
timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
    clearInterval(timer);
    timer = null;
    alert("Pomodoro complete!");
    }
}, 1000);
}
function resetTimer() {
clearInterval(timer);
timer = null;
  timeLeft = 25 * 60;
updateTimerDisplay();
}
startBtn.onclick = startTimer;
resetBtn.onclick = resetTimer;
updateTimerDisplay();

// ==== Notes ====
const notesArea = document.getElementById("notesArea");
notesArea.value = localStorage.getItem(NOTES_KEY) || "";
notesArea.addEventListener("input", () => {
localStorage.setItem(NOTES_KEY, notesArea.value);
});

// ==== Weather ====
const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");

async function getWeather() {
const city = cityInput.value.trim();
if (!city) return;
try {
    const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
    );
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();
    weatherResult.innerHTML = `
    <p><strong>${data.name}</strong></p>
    <p>${data.weather[0].description}</p>
    <p>🌡️ ${data.main.temp} °C</p>
    `;
} catch (err) {
    weatherResult.textContent = err.message;
}
}
getWeatherBtn.onclick = getWeather;