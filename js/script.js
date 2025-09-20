const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  if (taskText === "" || taskDate === "") {
    alert("Tugas dan tanggal tidak boleh kosong!");
    return;
  }

  const li = document.createElement("li");

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("task-info");

  const span = document.createElement("span");
  span.textContent = taskText;

  const dateSpan = document.createElement("span");
  dateSpan.textContent = `📅 ${taskDate}`;
  dateSpan.classList.add("date");

  // klik teks untuk toggle selesai
  span.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  infoDiv.appendChild(span);
  infoDiv.appendChild(dateSpan);

  const actions = document.createElement("div");
  actions.classList.add("actions");

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit");
  editBtn.onclick = () => editTask(span, dateSpan, li, actions);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";
  deleteBtn.classList.add("delete");
  deleteBtn.onclick = () => li.remove();

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(infoDiv);
  li.appendChild(actions);
  taskList.appendChild(li);

  taskInput.value = "";
  dateInput.value = "";
}

// Edit Task
function editTask(span, dateSpan, li, actions) {
  const input = document.createElement("input");
  input.type = "text";
  input.value = span.textContent;

  const dateEdit = document.createElement("input");
  dateEdit.type = "date";
  dateEdit.value = dateSpan.textContent.replace("📅 ", "");

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Simpan";
  saveBtn.classList.add("save");

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Batal";
  cancelBtn.classList.add("cancel");

  li.innerHTML = "";
  li.appendChild(input);
  li.appendChild(dateEdit);
  li.appendChild(saveBtn);
  li.appendChild(cancelBtn);

  saveBtn.onclick = () => {
    const newText = input.value.trim() || span.textContent;
    const newDate = dateEdit.value || dateSpan.textContent.replace("📅 ", "");
    span.textContent = newText;
    dateSpan.textContent = `📅 ${newDate}`;

    li.innerHTML = "";
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("task-info");
    infoDiv.appendChild(span);
    infoDiv.appendChild(dateSpan);
    li.appendChild(infoDiv);
    li.appendChild(actions);
  };

  cancelBtn.onclick = () => {
    li.innerHTML = "";
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("task-info");
    infoDiv.appendChild(span);
    infoDiv.appendChild(dateSpan);
    li.appendChild(infoDiv);
    li.appendChild(actions);
  };
}