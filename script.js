let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  save();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  save();
  renderTasks();
}

function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

function addTask() {
  const textInput = document.getElementById("taskInput");
  const deadlineInput = document.getElementById("deadline");

  const text = textInput.value.trim();
  const deadline = deadlineInput.value;

  if (text === "") return;

  tasks.push({
    text: text,
    deadline: deadline,
    done: false
  });

  textInput.value = "";
  deadlineInput.value = "";

  save();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  if (tasks.length === 0) {
    list.innerHTML = `
      <li style="text-align:center; opacity:0.6;">
        📭 No tasks yet<br>
        <small>Add your first task to get started</small>
      </li>
    `;
    return;
  }
  
  tasks
    .filter(task => {
      if (currentFilter === "done") return task.done;
      if (currentFilter === "todo") return !task.done;
      return true;
    })
    .forEach((task, index) => {
      const li = document.createElement("li");
      if (task.done) li.classList.add("done");

      const content = document.createElement("span");
      content.innerHTML = `
        <strong>${task.text}</strong><br>
        <small>Deadline: ${task.deadline || "None"}</small>
      `;
      content.onclick = () => toggleTask(index);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "X";
      deleteBtn.onclick = (e) => {
        e.stopPropagation();
        deleteTask(index);
      };

      li.appendChild(content);
      li.appendChild(deleteBtn);
      list.appendChild(li);
    });
    document.getElementById("totalCount").textContent = tasks.length;
    document.getElementById("doneCount").textContent =
      tasks.filter(t => t.done).length;
    document.getElementById("pendingCount").textContent =
      tasks.filter(t => !t.done).length;
    
}

renderTasks();

function toggleDarkMode() {
    document.body.classList.toggle("dark");
  }
  