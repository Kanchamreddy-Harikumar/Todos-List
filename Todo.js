let todoList=[];
let inputEle=document.getElementById("todoInput");
let addBtn=document.getElementById("addTodoButton");
let saveBtn=document.getElementById("saveTodoButton");
let unorderedList=document.getElementById("todoList");


let uniqueId=0
function createAndAppendTodo(){
    if(inputEle.value===""){
        alert("Enter a valid todo");
        return;
    }
    let todoText=inputEle.value;
    let todoId="todo"+uniqueId;
    let todoObject={
        id:todoId,
        text:todoText
    };
    appendTodoToDOM(todoObject,uniqueId);
    uniqueId+=1;
    todoList.push(todoObject);
}

function appendTodoToDOM(todoObject, idNumber) {
    let itemContainer = document.createElement("div");
    itemContainer.id = todoObject.id;
    itemContainer.classList.add("todo-item-container");

    let checkboxEle = document.createElement("input");
    checkboxEle.type = "checkbox";
    checkboxEle.id = "checkbox" + idNumber;
    checkboxEle.classList.add("checkbox-input");
    itemContainer.appendChild(checkboxEle);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container");

    let labelEle = document.createElement("label");
    labelEle.htmlFor = checkboxEle.id;
    labelEle.classList.add("checkbox-label");
    labelEle.textContent = todoObject.text;
    labelContainer.appendChild(labelEle);

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("fa-solid", "fa-trash-arrow-up");
    deleteIcon.onclick = function () {
        unorderedList.removeChild(itemContainer);
        todoList = todoList.filter(function (eachTodo) {
            return eachTodo.id !== todoObject.id;
        });
    } 
    labelContainer.appendChild(deleteIcon);

    itemContainer.appendChild(labelContainer);
    unorderedList.appendChild(itemContainer);
}


function saveTodoList(){
    localStorage.setItem("todoList",JSON.stringify(todoList));
    alert("Todo List Saved Successfully!");
}

function loadTodoList() {
    const savedTodos = localStorage.getItem("todoList");
    if (savedTodos) {
        todoList = JSON.parse(savedTodos);
        // Clear existing DOM items first
        unorderedList.innerHTML = "";
        // Re-append all saved todos
        todoList.forEach(function(todoObject, index) {
            appendTodoToDOM(todoObject, index);
        });
        // Set uniqueId to next available (length of array)
        uniqueId = todoList.length;
    }
}

addBtn.addEventListener("click",createAndAppendTodo);
saveBtn.addEventListener("click",saveTodoList);
document.addEventListener("DOMContentLoaded",loadTodoList);
