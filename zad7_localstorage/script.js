const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

const STORAGE_KEY = 'mojeZadania';

function getTasksFromStorage() {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
}

function saveTasksToStorage(tasksArray) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksArray));
}

function renderTasks() {

    taskList.innerHTML = '';
    
    const tasks = getTasksFromStorage();

    tasks.forEach((taskText, index) => {
        const li = document.createElement('li');
        li.textContent = taskText;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Usuń';
        deleteBtn.className = 'delete-btn';

        deleteBtn.onclick = function() {
            deleteTask(index);
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function addTask() {
    const newTask = taskInput.value.trim();
    
    if (newTask !== '') {
        const tasks = getTasksFromStorage();
        tasks.push(newTask);
        saveTasksToStorage(tasks);
        
        taskInput.value = '';
        renderTasks();
    } else {
        alert('Proszę wpisać tekst zadania!');
    }
}

function deleteTask(indexToRemove) {
    const tasks = getTasksFromStorage();
    tasks.splice(indexToRemove, 1);
    saveTasksToStorage(tasks);
    renderTasks();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

renderTasks();