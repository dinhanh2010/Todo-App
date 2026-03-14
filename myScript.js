const input=document.getElementById('todo-input');
const addBtn=document.getElementById('add-btn');
const todoList=document.getElementById('todo-list');

addBtn.addEventListener('click', function(){
    const taskText = input.value;
    if (taskText===""){
        alert("Bạn ơi, hãy nhập việc gì đó đã!");
        return;
    }
    const newTask = document.createElement('li');
    newTask.innerText = taskText;
    todoList.appendChild(newTask);
    input.value="";
});
