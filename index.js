let todoContainerEl =document.getElementById("todoContainer");
let userTodoEl=document.getElementById("userTodo");
let errorMsgEl=document.getElementById("errorMsg");
let onSaveTodoEl=document.getElementById("onSaveTodo");
 let onRemoveTodoEl=document.getElementById("onRemoveTodo");

function getTodoFromLocalStorage(){
  let todoFromLocalStorage = localStorage.getItem("myTodoList");
 if(todoFromLocalStorage===null){
      return[];
 }
 else{
  let parsedTodo=JSON.parse(todoFromLocalStorage);
  return parsedTodo;
 }
}

    let todoList=getTodoFromLocalStorage();
// let todoList=[
//    {
//          title:"Html",
//          id:1
//    },
//    {
//        title:"Css",
//        id:2
//    },
//    {
//        title:"Bootstrap",
//        id:3
//    }

  
// ]



function onTodoStatusChange(titleId,checkboxId,todoId){
  let MyTitleEl=document.getElementById(titleId);
  let myCheckboxEl=document.getElementById(checkboxId);

  if(myCheckboxEl.checked===true){
    MyTitleEl.classList.add("checked");
  
    isChecked=false;
  }
  else{
      MyTitleEl.classList.remove("checked");
   
  }
  function findIndex(e){
    return todoId === todo.id;
  }
  let ChangeIndex= todoList.findIndex(findIndex);
  if(todoList[ChangeIndex].isChecked===false){
    todoList[ChangeIndex].isChecked=true;
  }
  else{

  
  todoList[ChangeIndex].isChecked=false;
  }
}

function onTodoDelete(todoId){

let myTodoEl=document.getElementById(todoId);
todoContainerEl.removeChild(myTodoEl);

let deleteIndex =todoList.findIndex(eachTodo=> eachTodo.id === todoId);

todoList.splice(deleteIndex,1);

}



function createAndAppendTodo(todo){
  let checkboxId= "myCheckbox"+todo.id;
  let titleId="MyTitle"+todo.id;
  let todoId="todo"+todo.id;


 let listContEl =document.createElement("li");
 listContEl.classList.add("list-cont-todo");
 listContEl.id=todoId;
 todoContainerEl.appendChild(listContEl);


 let checkBoxEl =document.createElement("input");
   checkBoxEl.type="checkbox";
   checkBoxEl.id=checkboxId;
  if( todo.isChecked === true){
    checkBoxEl.checked=true;
   }  
   checkBoxEl.onclick=function(){
       onTodoStatusChange(titleId,checkboxId ,todo.id);
   }
   listContEl.appendChild(checkBoxEl);

    let LabelEl =document.createElement("label");
      LabelEl.classList.add("label-cont");
      LabelEl.htmlFor=checkboxId;
   listContEl.appendChild(LabelEl);
   
   let titleEl= document.createElement("h4");
   titleEl.textContent =todo.title;
   titleEl.id=titleId;
   if(todo.isChecked === true){

    titleEl.classList.add("checked");
   }
   LabelEl.appendChild(titleEl);

   let deleteBtnEl = document.createElement("button");
   deleteBtnEl.classList.add("delete-btn");
  LabelEl.appendChild(deleteBtnEl);
  deleteBtnEl.onclick=function(){

   onTodoDelete(todoId);
  }

    let deleteIconEl = document.createElement("i");
   deleteIconEl.classList.add("fa-solid","fa-trash");
   deleteBtnEl.appendChild(deleteIconEl);

   
}

// let todoListLength=todoList.length;


function onAddNewTodo(){

  let userInVal= userTodoEl.value;

  if(userInVal===""){
    errorMsgEl.textContent="Pleae Enter A Valid Text!!!!"
  }
  
  else{
    // todoListLength=todoListLength+1;
    if(userInVal!==""){
errorMsgEl.textContent="add ToDo successfully!!!";
    }
       let newTodo={
      title:userInVal,
      id: Date.now(),  //todoListLength,
      isChecked:false,

    }
      createAndAppendTodo(newTodo);
      todoList.push(newTodo);
      console.log(todoList);
      userTodoEl.value="";

    
  
 
  }
   
}

for(let todo of todoList){
   
  createAndAppendTodo(todo);

}

function onSaveTodo(){
 
  let stringifyTodo =JSON.stringify(todoList);
  localStorage.setItem("myTodoList",stringifyTodo);
  onSaveTodo;
}



// @media (min-width:768px )and (max-width:1024px){
//   .todo-main-cont{
//       width: 50%;
//      padding:10px;
//   }

// }