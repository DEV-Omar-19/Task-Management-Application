const task = document.getElementById('task');
const tasks_board = document.getElementById('tasks-board');
const clearBtn = document.getElementById('clear');

const see_all = document.getElementById('all');
const see_active = document.getElementById('active');
const see_completed = document.getElementById('completed');
const see_filter = document.getElementById('filter');


let max_tasks = 10;

let tasks = [];
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function add(completed = false) {

    if (task.value === "") {
        alert("you can't add an empty task");
        return;
    }

    if (tasks.some(t => t.text === task.value)) {
        alert("this task already exists");
        return;
    }

    if (tasks.length >= max_tasks) {
        alert("Maximum tasks achieved");
        return;
    }

    let item = document.createElement('div');

    item.dataset.completed = completed;

    item.className = 'task-item';

    let text = document.createElement('span');
    text.innerText = task.value;

    if (completed) {
        text.classList.add('completed');
    }

    text.addEventListener('click', () => {
        text.classList.toggle('completed');

        let currentTask = tasks.find(t => t.text === text.innerText);

        currentTask.completed = !currentTask.completed;
        item.dataset.completed = currentTask.completed;

        saveTasks();
    });

    let remove = document.createElement('button');
    remove.innerText = 'Delete';
    remove.className = 'remove';

    remove.addEventListener('click', () => {

        item.remove();

        tasks = tasks.filter(t => t.text !== text.innerText);
        saveTasks();
        counter();

        console.log('task deleted');
    });

    item.appendChild(text);
    item.appendChild(remove);

    tasks_board.appendChild(item);

    tasks.push({
        text: task.value,
        completed: completed
    });
    saveTasks();

    counter();

    console.log('new task added');

    task.value = "";
}

function counter() {
    const counter = document.getElementById('tasks_counter');
    counter.value = 'Total Tasks : ' + tasks.length
}

function open_filter() {
    see_all.style.display = 'block';
    see_active.style.display = 'block';
    see_completed.style.display = 'block';
    see_filter.style.display = 'none';
}

function close_filter() {
    see_all.style.display = 'none';
    see_active.style.display = 'none';
    see_completed.style.display = 'none';
    see_filter.style.display = 'block';
}

clearBtn.addEventListener('click', () => {

    tasks = [];

    saveTasks();

    counter();

    let allTasks = document.querySelectorAll('.task-item');

    allTasks.forEach(item => {
        item.remove();
    });

});

const completedBtn = document.getElementById('completed');

completedBtn.addEventListener('click', () => {

    let allTasks = document.querySelectorAll('.task-item');

    allTasks.forEach(item => {

        if (item.dataset.completed === 'true') {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }

    });
    close_filter();
});

const activeBtn = document.getElementById('active');

activeBtn.addEventListener('click', () => {

    let allTasks = document.querySelectorAll('.task-item');

    allTasks.forEach(item => {

        if (item.dataset.completed === 'false') {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
    close_filter();
});
const all = document.getElementById('all');

all.addEventListener('click', () => {

    let allTasks = document.querySelectorAll('.task-item');

    allTasks.forEach(item => {
        item.style.display = 'flex';
    });
    close_filter()
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        add()
    }
})

function loadTasks() {

    let storedTasks = localStorage.getItem('tasks');

    if (storedTasks) {

        let parsedTasks = JSON.parse(storedTasks);

        parsedTasks.forEach(savedTask => {

            task.value = savedTask.text;

            add(savedTask.completed);

        });
    }
}

loadTasks();