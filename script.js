let tasks = [];

try {
    const savedTasks = localStorage.getItem("taskflowTasks");
    tasks = savedTasks ? JSON.parse(savedTasks) : [];
} catch (error) {
    console.error("Error loading saved tasks:", error);
    tasks = [];
}

function saveTasks() {
    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}


const searchInput = document.querySelector("#task-search");

let searchQuery = "";

searchInput.addEventListener("input", function () {
    searchQuery = this.value.trim().toLowerCase();
    render();
});


const statusOrder = ["todo", "doing", "done"];
const taskLists = document.querySelectorAll(".task-list");
const taskCounts = document.querySelectorAll(".task-count");

function render() {
    taskLists.forEach(list => {
        list.innerHTML = "";
    });

        const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery)
        );

    filteredTasks.forEach(task => {
        const taskList = document.querySelector(
            `[data-status="${task.status}"]`
        );

        const taskCard = document.createElement("article");
        taskCard.className = "task-card";

        const currentIndex = statusOrder.indexOf(task.status);

        const priorityLabel = document.createElement("span");
        priorityLabel.className = `priority ${task.priority}`;
        priorityLabel.textContent = `${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority`;

        const taskTitle = document.createElement("h4");
        taskTitle.textContent = task.title;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        actions.innerHTML = `
            <button type="button" class="move-left" data-id="${task.id}" ${currentIndex === 0 ? "disabled" : ""}>←</button>
            <button type="button" class="move-right" data-id="${task.id}" ${currentIndex === statusOrder.length - 1 ? "disabled" : ""}>→</button>
            <button type="button" class="delete-task" data-id="${task.id}">Delete</button>
        `;

        taskCard.append(priorityLabel, taskTitle, actions);


        taskList.appendChild(taskCard);
    });

    taskCounts.forEach((count, index) => {
        count.textContent = tasks.filter(
            task => task.status === statusOrder[index]
        ).length;
    });
}

render();


const addTaskForm = document.querySelector(".add-task-form");
const taskInput = document.querySelector(".add-task-form input");
const prioritySelect = document.querySelector(".add-task-form select");

addTaskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (title === "") {
        alert("Please enter a task title.");
        return;
    }

    if (priority === "") {
        alert("Please select a task priority.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priority,
        status: "todo"
    };

    tasks.push(newTask);
    saveTasks();

    render();

    addTaskForm.reset();
});



const kanbanBoard = document.querySelector(".kanban-board");

kanbanBoard.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const taskId = Number(button.dataset.id);

    if (
        button.classList.contains("move-left") ||
        button.classList.contains("move-right")
    ) {

        const task = tasks.find(task => task.id === taskId);

        const currentIndex = statusOrder.indexOf(task.status);

        if (button.classList.contains("move-left") && currentIndex > 0) {
            task.status = statusOrder[currentIndex - 1];
        }

        if (button.classList.contains("move-right") && currentIndex < statusOrder.length - 1) {
            task.status = statusOrder[currentIndex + 1];
        }

        saveTasks();
        render();

    }

    if (button.classList.contains("delete-task")) {
        const shouldDelete = confirm("Are you sure you want to delete this task?");

        if (shouldDelete) {
            const taskIndex = tasks.findIndex(task => task.id === taskId);

            if (taskIndex !== -1) {
                tasks.splice(taskIndex, 1);
                saveTasks();
                render();
            }
        }
    }
});


const importTaskButton = document.querySelector(".import-task-btn");

importTaskButton.addEventListener("click", async function () {
    importTaskButton.textContent = "Importing...";
    importTaskButton.disabled = true;

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch sample tasks.");
        }

        const importedTasks = await response.json();

        importedTasks.forEach(item => {
            const newTask = {
                id: Date.now() + Math.random(),
                title: item.title,
                priority: "medium",
                status: item.completed ? "done" : "todo"
            };

            tasks.push(newTask);
        });

        saveTasks();
        render();

    } catch (error) {
        alert("Unable to import tasks. Please check your internet connection and try again.");
        console.error("Import error:", error);

    } finally {
        importTaskButton.textContent = "Import Sample Tasks";
        importTaskButton.disabled = false;
    }
});




