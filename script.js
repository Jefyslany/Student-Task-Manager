let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  const filter = document.getElementById("filterStatus").value;
  const sort = document.getElementById("sortOrder").value;
  list.innerHTML = "";

  let filteredTasks = tasks;
  if (filter !== "All") {
    filteredTasks = filteredTasks.filter(t => t.status === filter);
  }

  if (sort === "Newest") {
    filteredTasks = filteredTasks.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else {
    filteredTasks = filteredTasks.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task";
    li.innerHTML = `
      <div class="task-info">
        <h3>${task.title}</h3>
        <small>${task.date} • <span class="status-${task.status}">${task.status}</span></small>
        <p>${task.desc}</p>
      </div>
      <div class="task-actions">
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });

  updateStats();
}

function addTask() {
  const title = document.getElementById("taskTitle").value;
  const desc = document.getElementById("taskDesc").value;
  const date = document.getElementById("taskDeadline").value;
  const status = document.getElementById("taskStatus").value;

  if (!title || !date) {
    alert("Please enter task title and deadline!");
    return;
  }

  tasks.push({ title, desc, date, status });
  saveTasks();
  renderTasks();

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";
  document.getElementById("taskDeadline").value = "";
}

function editTask(index) {
  const task = tasks[index];
  document.getElementById("taskTitle").value = task.title;
  document.getElementById("taskDesc").value = task.desc;
  document.getElementById("taskDeadline").value = task.date;
  document.getElementById("taskStatus").value = task.status;

  deleteTask(index);
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function clearAll() {
  tasks = [];
  saveTasks();
  renderTasks();
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Completed").length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("taskCount").textContent = total;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressFill").style.width = percent + "%";
}

document.getElementById("addTaskBtn").addEventListener("click", addTask);
document.getElementById("filterStatus").addEventListener("change", renderTasks);
document.getElementById("sortOrder").addEventListener("change", renderTasks);
document.getElementById("clearAll").addEventListener("click", clearAll);

renderTasks();
