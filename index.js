// chaqirib olish
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// tasks massivini localStorage'dan boshlang, agar u mavjud bo'lmasa bo'shating
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Mavjud vazifalarning dastlabki ko'rinishi
renderTasks();

// Voqea tinglovchisi: Formani yuborish (Vazifa qo'shish)
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    // Vazifa ob'ektini yarating
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Qo'shish va saqlash
    tasks.push(newTask);
    saveAndRender();

    // Shakl maydonini tozalash
    todoInput.value = '';
});

// Funktsiya: massivdagi barcha vazifalarni foydalanuvchi interfeysiga chiqarish
function renderTasks() {
    todoList.innerHTML = '';

    tasks.forEach(task => {
        // konteynerini yarating
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        // Matn elementini yarating
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = task.text;
        // To'liq bosish ishlovchisini yoqish/o'chirish
        span.addEventListener('click', () => toggleTaskComplete(task.id));

        // O'chirish tugmasini yarating
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '&times;'; // '×' belgisini ko'rsatish
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        // Ota tuzilmalarga ilova qiling
        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

// Funktsiya: Vazifaning holatini (tayyor/tayyor emas) o'zgartirish
function toggleTaskComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveAndRender();
}

// Funktsiya: vazifani holatdan olib tashlash
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

// Funktsiya: Mahalliy saqlash bilan sinxronlashtirish va foydalanuvchi interfeysi tartibini yangilash
function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
    renderTasks();
}
