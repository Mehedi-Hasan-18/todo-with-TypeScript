import './style.css'

interface TODO {
  title: string,
  isCompleted: boolean,
  readonly id: string
}



const todos: TODO[] = [];

const storedTodo = localStorage.getItem("todo");
if (storedTodo) {
  const parseTodo: TODO[] = JSON.parse(storedTodo);
  todos.push(...parseTodo);
}

const todosContainer = document.querySelector(".todoContainer") as HTMLDivElement;

const todoInput = document.getElementsByName("title")[0] as HTMLInputElement;

const myForm = document.getElementById("myForm") as HTMLFormElement;

myForm.onsubmit = (e: SubmitEvent) => {
  e.preventDefault();

  const todo: TODO = {
    title: todoInput.value,
    isCompleted: false,
    id: crypto.randomUUID(),
  }

  todos.push(todo);
  saveToLocalStorage();
  todoInput.value = "";
  renderTodo(todos);
}

const generateTodoItem = (title: string, isCompleted: boolean, id: string) => {
  const todo = document.createElement("div");
  todo.className = "todo";

  //creating a checkbox
  const checkBox = document.createElement("input");
  checkBox.setAttribute("type", "checkbox");
  checkBox.className = "isCompleted";
  checkBox.checked = isCompleted;
  checkBox.onchange = () => {
    const todoItem = todos.find(item => item.id === id);
    if (todoItem) {
      todoItem.isCompleted = checkBox.checked;
    }
    saveToLocalStorage();
    paragraph.className = checkBox.checked ? "textCut" : "";
  };

  //creating p for title
  const paragraph = document.createElement("p");
  paragraph.innerText = title;
  paragraph.className = isCompleted ? "textCut" : "";

  //creating btn
  const btn = document.createElement("button");
  btn.innerText = "X";
  btn.className = "deleteBtn";
  btn.onclick = () => {
    deleteTodo(id);
  }
  //appending
  todo.append(checkBox, paragraph, btn);
  todosContainer.append(todo);
}

const deleteTodo = (id: string) => {
  const idx = todos.findIndex(item => item.id === id);
  todos.splice(idx, 1);
  saveToLocalStorage();
  renderTodo(todos);
}

const renderTodo = (todos: TODO[]) => {
  todosContainer.innerText = "";
  todos.forEach((item => {
    generateTodoItem(item.title, item.isCompleted, item.id);
  }));
};

const saveToLocalStorage = () => {
  localStorage.setItem("todo", JSON.stringify(todos));
}

renderTodo(todos);