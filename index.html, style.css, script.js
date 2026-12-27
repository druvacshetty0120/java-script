<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>JS Task Tracker</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="container">
    <header>
      <h1>Task Tracker</h1>
      <p id="stats">0 tasks remaining</p>
    </header>

    <form id="task-form">
      <input type="text" id="task-input" placeholder="Add a new task..." required />
      <select id="priority-select">
        <option value="low">Low</option>
        <option value="medium" selected>Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit">Add</button>
    </form>

    <div class="filters">
      <button data-filter="all" class="active">All</button>
      <button data-filter="active">Active</button>
      <button data-filter="completed">Completed</button>
    </div>

    <ul id="task-list"></ul>
  </main>
  <script src="script.js"></script>
</body>
</html>
* { box-sizing: border-box; font-family: system-ui, sans-serif; }
body { background: #0f172a; color: #f8fafc; display: flex; justify-content: center; padding: 2rem 1rem; margin: 0; }
.container { width: 100%; max-width: 480px; background: #1e293b; padding: 1.5rem; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.3); }
header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 1rem; }
h1 { margin: 0; font-size: 1.5rem; }
#stats { margin: 0; color: #94a3b8; font-size: 0.9rem; }
form { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
input, select, button { padding: 0.6rem; border-radius: 6px; border: 1px solid #334155; background: #0f172a; color: #f8fafc; }
input { flex: 1; }
button { background: #3b82f6; border: none; font-weight: 600; cursor: pointer; }
button:hover { background: #2563eb; }
.filters { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
.filters button { background: #334155; font-size: 0.85rem; padding: 0.4rem 0.8rem; }
.filters button.active { background: #3b82f6; }
ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
li { display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 0.75rem; border-radius: 8px; border-left: 4px solid #64748b; }
li.high { border-left-color: #ef4444; }
li.medium { border-left-color: #f59e0b; }
li.low { border-left-color: #10b981; }
li.done span { text-decoration: line-through; color: #64748b; }
.delete-btn { background: transparent; color: #ef4444; padding: 0.25rem 0.5rem; }
.delete-btn:hover { background: rgba(239, 68, 68, 0.15); }

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const taskList = document.getElementById('task-list');
const stats = document.getElementById('stats');
const filterButtons = document.querySelectorAll('.filters button');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  render();
}

function render() {
  taskList.innerHTML = '';
  const filtered = tasks.filter(t => {
    if (currentFilter === 'active') return !t.done;
    if (currentFilter === 'completed') return t.done;
    return true;
  });

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `${task.priority} ${task.done ? 'done' : ''}`;
    li.innerHTML = `
      <span style="cursor:pointer" onclick="toggleTask(${task.id})">${task.text}</span>
      <button class="delete-btn" onclick="deleteTask(${task.id})">✕</button>
    `;
    taskList.appendChild(li);
  });

  const remaining = tasks.filter(t => !t.done).length;
  stats.textContent = `${remaining} task${remaining === 1 ? '' : 's'} remaining`;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  tasks.push({
    id: Date.now(),
    text: input.value.trim(),
    priority: prioritySelect.value,
    done: false
  });
  input.value = '';
  saveAndRender();
});

window.toggleTask = id => {
  tasks = tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t));
  saveAndRender();
};

window.deleteTask = id => {
  tasks = tasks.filter(t => t.id !== id);
  saveAndRender();
};

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

render();
