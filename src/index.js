import "./styles.css";
import { TodoApp } from "./dom";

const myTodoApp = new TodoApp('#todo-form', '#todolist',);
myTodoApp.init();