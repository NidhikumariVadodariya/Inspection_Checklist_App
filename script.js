// JAVASCRIPT

// Get HTML elements

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const emptyState = document.querySelector(".empty-state");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const filterButtons = document.querySelectorAll(".filter-btn");
const clearAllBtn = document.getElementById("clearAllBtn");


// store tasks

let tasks = JSON.parse(localStorage.getItem("inspectionTasks")) || [];
let currentFilter = "All";

// save tasks on localstorage

function saveTasks() {
    localStorage.setItem("inspectionTasks", JSON.stringify(tasks));
}

// render tasks on screen

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "Completed") {
        filteredTasks = tasks.filter(function (task) {
            return task.completed === true;
        });
    }

    if (currentFilter === "Pending") {
        filteredTasks = tasks.filter(function (task) {
            return task.completed === false;
        });
    }

    filteredTasks.forEach(function (task) {
        
        const taskItem = document.createElement("div");
        taskItem.classList.add("task-item");

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        taskItem.innerHTML = `
            <div class="task-left">
                <input type = "checkbox" ${task.completed ? "checked" : ""}>
                <span class = "task-text">${task.text}</span>
            </div>

            <span class = "status ${task.completed ? "completed" : "pending"}">
                ${task.completed ? "Completed" : "Pending"}
            </span>

            <button class = "delete-btn">🗑 Delete</button>
        `;

        const checkbox = taskItem.querySelector("input");
        const deleteBtn = taskItem.querySelector(".delete-btn");

        checkbox.addEventListener("change", function () {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        deleteBtn.addEventListener("click", function () {
            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });

            saveTasks();
            renderTasks();
        });

        taskList.appendChild(taskItem);

    });

    updateStats();
    updateEmptyState();

}

// add new task

function addTask() {
    
    const taskText = taskInput.value.trim();

    if(taskText === "") {
        alert("Please enter an inspection item.");
        return;
    }

    const newTask = {
        id: Date.now(),
        text:taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    taskInput.focus();

    saveTasks();
    renderTasks();
}

// update stats

function updateStats() {
    
    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(function (task) {
        return task.completed === true;
    }).length;

    completedTasks.textContent = completed;
    pendingTasks.textContent = tasks.length - completed;

}

// show/hide empty message

function updateEmptyState() {
    
    if (tasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }
}

// filter tasks

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        currentFilter = button.dataset.filter;

        renderTasks();
    });

});


// add task by button click

addTaskBtn.addEventListener("click", addTask);

// add task by pressing enter

taskInput.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        addTask();
    }
});

// initial render
renderTasks();

// listed all clear button

clearAllBtn.addEventListener("click", function() {
    tasks = [];

    saveTasks();
    renderTasks();
});