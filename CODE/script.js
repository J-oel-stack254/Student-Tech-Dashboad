let task = [];

function addTask() {
    let input = document.getElementById('taskInput');
    let task = input.ariaValueMax;

    if(task == "") return;

    task.push({name:task,done:false});

    input.value = "";

    renderTask();
}

function renderTask() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";
    let doneCount = 0;
 tasks.forEach((t, index) => {
    let li = document.createElement("li");
    li.textContent = t.name;

    li.onclick = function () {
      tasks[index].done = !tasks[index].done;
      renderTasks();
    };

    if (t.done) {
      li.style.textDecoration = "line-through";
      doneCount++;
    }

    list.appendChild(li);
  });

  document.getElementById("done").innerText = doneCount;
  document.getElementById("pending").innerText = tasks.length - doneCount;
  document.getElementById("total").innerText = tasks.length;
}

