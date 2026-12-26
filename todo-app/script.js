let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Get saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    const total = tasks.length;

const completed = tasks.filter(function(task) {
    return task.completed;
}).length;

const pending = total - completed;

document.getElementById("totalTasks").textContent = total;
document.getElementById("completedTasks").textContent = completed;
document.getElementById("pendingTasks").textContent = pending;

    const filteredTasks = tasks
    .map((task, index) => ({...task, originalIndex: index}))
    .filter(function(task) {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Complete task
        taskText.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            tasks.splice(task.originalIndex, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(taskText);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}

// Add new task
addTaskBtn.addEventListener("click", function() {

    const task = taskInput.value.trim();

    if (task !== "") {

        currentFilter = "all";

        tasks.push({
            text: task,
            completed: false
        });

        saveTasks();
        displayTasks();
        taskInput.value = "";
    }

});

// Display saved tasks when page opens
displayTasks();

const filterButtons = document.querySelectorAll("[data-filter]");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});

const total = tasks.length;

const completed = tasks.filter(function(task) {
    return task.completed;
}).length;

const pending = total - completed;

document.getElementById("totalTasks").textContent = total;

document.getElementById("completedTasks").textContent = completed;

document.getElementById("pendingTasks").textContent = pending;