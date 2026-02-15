const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const list = document.getElementById("taskList");

// Load tasks from local storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

// Add task
addBtn.addEventListener("click", () => {
  const taskText = input.value.trim();
  if (taskText === "") return;

  tasks.push({ text: taskText, completed: false });
  input.value = "";
  saveAndRender();
});

// Render all tasks
function renderTasks() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      tasks[index].completed = !tasks[index].completed;
      saveAndRender();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const buttons = document.createElement("div");
    buttons.classList.add("task-buttons");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.onclick = () => editTask(index);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete");
    delBtn.onclick = () => {
      tasks.splice(index, 1);
      saveAndRender();
    };

    
    if (task.completed) {
      editBtn.disabled = true;
      editBtn.style.opacity = "0.5"; // optional styling
      editBtn.title = "Cannot edit a completed task";
    }

    buttons.appendChild(editBtn);
    buttons.appendChild(delBtn);
    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(buttons);
    list.appendChild(li);
  });
}


function editTask(index) {

  if (tasks[index].completed) {
    alert("You cannot edit a completed task!");
    return;
  }

  const newText = prompt("Edit your task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveAndRender();
  }
}

// Save to local storage
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}
