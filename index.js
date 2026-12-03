'use strict';

const STORAGE_KEY = 'tasks';
const LEGACY_STORAGE_KEY = 'data'; // Old versions saved the list's raw HTML here.

const taskForm = document.getElementById('taskForm');
const inputBox = document.getElementById('inputBox');
const listContainer = document.getElementById('listContainer');
const message = document.getElementById('message');

/** @type {{id: string, text: string, done: boolean}[]} */
let tasks = loadTasks();

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Converts the HTML saved by the old version into task objects. DOMParser
 * creates an inert document, so no scripts or event handlers in the saved
 * HTML can run; only plain text is kept.
 */
function migrateLegacyData(html) {
  const doc = new DOMParser().parseFromString(`<ul>${html}</ul>`, 'text/html');
  return Array.from(doc.querySelectorAll('li'), (li) => {
    li.querySelectorAll('span').forEach((span) => span.remove()); // the "×" delete icon
    return { id: createId(), text: li.textContent.trim(), done: li.classList.contains('checked') };
  }).filter((task) => task.text !== '');
}

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {
    // Corrupted data: start fresh below.
  }

  const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
  if (legacy) {
    const migrated = migrateLegacyData(legacy);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    return migrated;
  }
  return [];
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createTaskElement(task) {
  const item = document.createElement('li');
  item.className = 'task';
  item.dataset.id = task.id;

  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.done;

  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.text; // textContent, never innerHTML, so user input cannot inject HTML.

  label.append(checkbox, text);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = '×';
  deleteButton.setAttribute('aria-label', `Delete task: ${task.text}`);

  item.append(label, deleteButton);
  return item;
}

function render() {
  listContainer.replaceChildren(...tasks.map(createTaskElement));
}

function showMessage(text) {
  message.textContent = text;
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = inputBox.value.trim();

  if (text === '') {
    showMessage('Please type a task first.');
    inputBox.focus();
    return;
  }

  tasks.push({ id: createId(), text, done: false });
  saveTasks();
  render();
  showMessage('');
  inputBox.value = '';
  inputBox.focus();
});

// One listener for the whole list (event delegation).
listContainer.addEventListener('change', (event) => {
  if (event.target.type !== 'checkbox') return;
  const task = tasks.find((t) => t.id === event.target.closest('.task').dataset.id);
  if (task) {
    task.done = event.target.checked;
    saveTasks();
  }
});

listContainer.addEventListener('click', (event) => {
  const button = event.target.closest('.delete-btn');
  if (!button) return;
  const id = button.closest('.task').dataset.id;
  const index = tasks.findIndex((t) => t.id === id);
  const removed = tasks.splice(index, 1)[0];
  saveTasks();
  render();
  showMessage(`Deleted "${removed.text}".`);
  inputBox.focus();
});

render();
