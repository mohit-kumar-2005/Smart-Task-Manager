// State Setup
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

// 1. Save to LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 2. Render UI
function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>
            <button class="del-btn" onclick="deleteTask(${index}, event)">X</button>
        `;

        // Toggle Task
        li.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        list.appendChild(li);
    });
}

// 3. Add Task
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
});

// 4. Delete Task
function deleteTask(index, event) {
    event.stopPropagation(); // Bubbling rokne ke liye
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Initial Call
renderTasks();