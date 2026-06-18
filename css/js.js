let form = document.forms[0];
let task=document.getElementById("todo");
let taskComleted=document.getElementById("completed");

let todoData = [];


function render() 
{
    task.innerHTML = '';
    taskComleted.innerHTML = '';
    // localStorage.getItem("todoData", JSON.stringify(todoData));
    todoData = JSON.parse(localStorage.getItem("todoData"));
    console.log('todoData', todoData)


    todoData.forEach((item,i) =>{
        
        let li = document.createElement("li"); // создаем элемент списка
        li.classList.add("todo-item"); // добавляем класс элементу списка
        
        li.innerHTML = `<span class="text-todo">${item.task}</span>         <div class="todo-buttons">         <button class="todo-remove" id ='${i}'></button>         <button class="todo-complete"></button>         </div>`;
        
        if(!item.completed)
        {
            task.append(li);
        } else 
        {
            taskComleted.append(li);
        }


        let btnComlete=li.querySelector(".todo-complete");
        console.log('btnComlete', btnComlete)
        btnComlete.addEventListener("click", (e)=>
        {
            item.completed = !item.completed;
            localStorage.setItem("todoData", JSON.stringify(todoData));
            render();
        });

        let btnRemove=li.querySelector(".todo-remove");
        btnRemove.addEventListener("click", (e)=>
        {
            todoData.splice(i,1);
            localStorage.setItem("todoData", JSON.stringify(todoData));
            render();
        });
    })
}

let getValue = function(e) 
{
    e.preventDefault(); // отменяем стандартное поведение формы
    let value = e.target.elements[0].value;
    let todoTask = 
    {
        task: value,
        completed: false
    }
    todoData.push(todoTask);
    localStorage.setItem("todoData", JSON.stringify(todoData));
    e.target.elements[0].value = '';
    render();
}

form.addEventListener("submit", getValue); // отслеживаем событие отправки формы
document.addEventListener("DOMContentLoaded", render);