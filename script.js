// Select Elements
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task
addTaskBtn.addEventListener("click", () => {

    const task = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    // Validation
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Convert Time to AM/PM
    let formattedTime = "No Time";

    if (time) {

        const [hours, minutes] = time.split(":");

        const tempDate = new Date();

        tempDate.setHours(hours, minutes);

        formattedTime = tempDate.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });

    }

    // Create Task
    const li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <div class="task-info">
            <h3>${task}</h3>
            <p>📅 ${date || "No Date"} &nbsp;&nbsp; ⏰ ${formattedTime}</p>
        </div>

        <div class="actions">
            <button class="complete">✔</button>
            <button class="edit">✏</button>
            <button class="delete">🗑</button>
        </div>
    `;

    taskList.appendChild(li);

    // Clear Inputs
    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    // Buttons
    const completeBtn = li.querySelector(".complete");
    const editBtn = li.querySelector(".edit");
    const deleteBtn = li.querySelector(".delete");

    // Complete Task
    completeBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    // Edit Task
    editBtn.addEventListener("click", () => {

        const newTask = prompt(
            "Edit your task:",
            li.querySelector("h3").textContent
        );

        if (newTask !== null && newTask.trim() !== "") {
            li.querySelector("h3").textContent = newTask.trim();
        }

    });

    // Delete Task
    deleteBtn.addEventListener("click", () => {

        if (confirm("Delete this task?")) {
            li.remove();
        }

    });

});

// Press Enter to Add Task
taskInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {
        addTaskBtn.click();
    }

});