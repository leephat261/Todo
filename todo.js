
const todoForm = document.querySelector(".todo__form");
const todoInput = document.querySelector(".todo__input");
const todoList = document.querySelector(".todo__list");

// ADD TASK CONTENT
todoForm.addEventListener("submit", function(event){
    event.preventDefault(); 
    
    let taskContent = todoInput.value.trim(); 
    
    if (taskContent != "") {
        addTask(taskContent); 
        todoInput.value = ""; 
    }
});

// ADD TASK
function addTask(text) {
    const li = document.createElement("li");
    li.className = "todo__item";
    
    li.innerHTML = `
        <span class="todo__text">${text}</span>
        <div class="todo__trash-icon"><i class="fa-solid fa-trash"></i></div>
    `;

    // line-through when done task
    li.addEventListener("click", function(){
        li.classList.toggle("done");
    });

    // delete task
    const nutXoa = li.querySelector(".todo__trash-icon");
    nutXoa.onclick = function() {
        li.remove(); 
    };

    todoList.appendChild(li); 
}