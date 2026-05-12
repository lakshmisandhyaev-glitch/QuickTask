let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {

  let taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach((task,index)=>{

    let li = document.createElement("li");

    li.innerHTML = `
      ${task.name} - ${task.priority}
      <button onclick="deleteTask(${index})">
      Delete
      </button>
    `;

    taskList.appendChild(li);

  });

  localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){

  let taskInput =
  document.getElementById("taskInput");

  let priority =
  document.getElementById("priority");

  if(taskInput.value==="") return;

  tasks.push({
    name:taskInput.value,
    priority:priority.value
  });

  taskInput.value="";

  renderTasks();
}

function deleteTask(index){

  tasks.splice(index,1);

  renderTasks();
}

renderTasks();