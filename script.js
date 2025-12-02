const taskInput = document.getElementById("taskText");
const prioritySelect = document.getElementById("priority");
const addBtn = document.getElementById("addTask");
const list = document.getElementById("taskList");
const suggestionEl = document.getElementById("suggestion");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// AI-like suggestion: suggest time based on priority and workload
function smartTimeSuggestion() {
  const high = tasks.filter(t => t.priority === "high").length;
  const total = tasks.length;
  if (total === 0) {
    suggestionEl.textContent = "✨ You’re all caught up! Add new tasks.";
  } else if (high >= 3) {
    suggestionEl.textContent = "⚡ You have multiple high-priority tasks. Focus now!";
  } else if (total > 5) {
    suggestionEl.textContent = "⏳ Busy day ahead! Schedule breaks every 2 hours.";
  } else {
    suggestionEl.textContent = "🧩 Looks manageable. Start with high-priority tasks.";
  }
}

function renderTasks() {
  list.innerHTML = "";
  tasks.sort((a, b) => {
    const order = { high: 1, medium: 2, low: 3 };
    return order[a.priority] - order[b.priority];
  });
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = `task priority-${t.priority}`;
    li.innerHTML = `
      <span>${t.text}</span>
      <div class="actions">
        <button class="edit" onclick="editTask(${i})">Edit</button>
        <button class="delete" onclick="deleteTask(${i})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  smartTimeSuggestion();
}

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return alert("Please enter a task.");
  const newTask = { text, priority: prioritySelect.value };
  tasks.push(newTask);
  taskInput.value = "";
  renderTasks();
});

function deleteTask(i) {
  tasks.splice(i, 1);
  renderTasks();
}

function editTask(i) {
  const newText = prompt("Edit task:", tasks[i].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[i].text = newText.trim();
    renderTasks();
  }
}

renderTasks();
