// Elemen DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const clearBtn = document.getElementById('clearBtn');
const resetBtn = document.getElementById('resetBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalTasksEl = document.getElementById('totalTasks');
const activeTasksEl = document.getElementById('activeTasks');
const completedTasksEl = document.getElementById('completedTasks');

// State
let tasks = [];
let currentFilter = 'all';

// Local Storage Key
const STORAGE_KEY = 'todoListTasks';

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    renderTasks();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    clearBtn.addEventListener('click', clearCompletedTasks);
    resetBtn.addEventListener('click', resetAllTasks);
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderTasks();
        });
    });
}

// Tambah tugas baru
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Silakan masukkan tugas terlebih dahulu!');
        taskInput.focus();
        return;
    }

    if (taskText.length > 100) {
        alert('Tugas terlalu panjang (maksimal 100 karakter)');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toLocaleString('id-ID')
    };

    tasks.push(newTask);
    saveTasksToStorage();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
}

// Toggle completed status
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
    }
}

// Hapus tugas
function deleteTask(id) {
    if (confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasksToStorage();
        renderTasks();
    }
}

// Hapus semua tugas yang selesai
function clearCompletedTasks() {
    const completedCount = tasks.filter(t => t.completed).length;
    
    if (completedCount === 0) {
        alert('Tidak ada tugas yang selesai untuk dihapus!');
        return;
    }

    if (confirm(`Hapus ${completedCount} tugas yang selesai?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasksToStorage();
        renderTasks();
    }
}

// Reset semua tugas
function resetAllTasks() {
    if (tasks.length === 0) {
        alert('Belum ada tugas untuk direset!');
        return;
    }

    if (confirm('Apakah Anda yakin ingin menghapus SEMUA tugas? Tindakan ini tidak dapat dibatalkan!')) {
        tasks = [];
        saveTasksToStorage();
        renderTasks();
    }
}

// Render tasks berdasarkan filter
function renderTasks() {
    todoList.innerHTML = '';
    
    // Filter tasks
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }

    // Render tasks
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
        todoList.innerHTML = '';
    } else {
        emptyState.classList.remove('show');
        filteredTasks.forEach(task => {
            const li = createTaskElement(task);
            todoList.appendChild(li);
        });
    }

    // Update stats
    updateStats();
}

// Buat elemen task
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `todo-item ${task.completed ? 'completed' : ''}`;
    
    li.innerHTML = `
        <div class="checkbox-wrapper">
            <input 
                type="checkbox" 
                ${task.completed ? 'checked' : ''} 
                onchange="toggleTask(${task.id})"
            >
        </div>
        <span class="todo-text">${escapeHtml(task.text)}</span>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Hapus</button>
    `;
    
    return li;
}

// Update statistik
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    totalTasksEl.textContent = total;
    activeTasksEl.textContent = active;
    completedTasksEl.textContent = completed;
}

// Escape HTML untuk keamanan
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Simpan ke Local Storage
function saveTasksToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Load dari Local Storage
function loadTasksFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        try {
            tasks = JSON.parse(stored);
        } catch (e) {
            console.error('Error loading tasks:', e);
            tasks = [];
        }
    }
}
