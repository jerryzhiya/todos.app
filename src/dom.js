export class TodoApp {
    constructor(formSelector, listSelector) {
        this.form = document.querySelector(formSelector);
        this.titleInput = this.form.querySelector('#title');
        this.discriptionInput = this.form.querySelector('#discription');
        this.dateInput = this.form.querySelector('#dueDate');
        this.titleError = this.form.querySelector('#titleError');
        this.discError = this.form.querySelector('#discError');
        this.dateError = this.form.querySelector('#dateError');
        this.priorityInput = this.form.querySelector('#priority');
        this.todolist = document.querySelector(listSelector);
        this.todos = [];
    }
    init() {
        this.form.addEventListener('submit', (event) => {
            event.preventDefault();
            this.addTodos();
        });
        this.loadTodos();
    }
    addTodos() {
        const title = this.titleInput.value.trim();
        const discription = this.discriptionInput.value.trim();
        const dueDate = this.dateInput.value;
        const priority = this.priorityInput.value;

        this.titleError.textContent = '';
        this.discError.textContent = '';
        this.dateError.textContent = '';

        if (!title) {
            this.titleError.textContent = "Please add a title";
            return;
        } else if (!discription) {
            this.discError.textContent = "Discription cannot be empty";
            return;
        } else if (!dueDate) {
            this.dateError.textContent = 'Date required';
        }

        if (title) {
            this.todos.push({ title, discription, dueDate, priority, completed: false, editing: false });
            this.saveTodos();
            this.renderTodos();
            this.form.reset();
        }
    }
    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
    loadTodos() {
        const stored = localStorage.getItem('todos');
        if (stored) {
            try {
                this.todos = JSON.parse(stored);
                this.renderTodos();
            } catch (error) {
                console.error('failed to parse todos', error);
                this.todos = [];
            }
        }
    }
    renderTodos() {
        this.todolist.innerHTML = '';
        this.todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.classList.add(`priority-${todo.priority.toLowerCase()}`)
            if (todo.completed)  li.classList.add('completed');
               
            

            const checkBox = document.createElement('input');
            checkBox.type = 'checkbox';
            checkBox.checked = todo.completed;
            checkBox.addEventListener('change', () => {
                this.todos[index].completed = checkBox.checked;
                this.saveTodos();
                this.renderTodos();
            });

            if (todo.editing) {
                const titleEdit = document.createElement('input');
                titleEdit.type = 'text';
                titleEdit.value = todo.title;

                const descEdit = document.createElement('textarea');
                descEdit.value = todo.description;

                const dateEdit = document.createElement('input');
                dateEdit.type = 'date';
                dateEdit.value = todo.dueDate;

                const priorityEdit = document.createElement('select');
                ['low', 'medium', 'high'].forEach(p => {
                    li.classList.add(`priority-${todo.priority.toLowerCase()}`)
                    const option = document.createElement('option');
                    option.value = p;
                    option.textContent = p + 'priority';
                    if (p === todo.priority) option.selected = true;
                    priorityEdit.appendChild(option);
                });

                const saveBtn = document.createElement('button');
                saveBtn.textContent = 'Save';
                saveBtn.addEventListener('click', () => {
                    this.todos[index].title = titleEdit.value.trim();
                    this.todos[index].discription = descEdit.value.trim();
                    this.todos[index].dueDate = dateEdit.value;
                    this.todos[index].priority = priorityEdit.value;
                    this.todos[index].editing = false;
                    this.saveTodos();
                    this.renderTodos();
                });

                const cancelBtn = document.createElement('button');
                cancelBtn.textContent = 'Cancel';
                cancelBtn.addEventListener('click', () => {
                    this.todos[index].editing = false;
                    this.renderTodos();
                });

                li.appendChild(titleEdit);
                li.appendChild(descEdit);
                li.appendChild(dateEdit);
                li.appendChild(priorityEdit);
                li.appendChild(saveBtn);
                li.appendChild(cancelBtn);
            } else {
                const titleSpan = document.createElement('span');
                titleSpan.textContent = todo.title;
                titleSpan.className = 'Title';

                const descSpan = document.createElement('p');
                descSpan.textContent = todo.discription;

                const meta = document.createElement('div');
                meta.className = 'meta';
                meta.textContent = `Due: ${todo.dueDate || 'No date'} | Priority: ${todo.priority}`;

                const editBtn = document.createElement('button');
                editBtn.textContent = 'Edit';
                editBtn.addEventListener('click', () => {
                    this.todos[index].editing = true;
                    this.renderTodos();
                });

                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Delete';
                deleteBtn.addEventListener('click', () => {
                    this.todos.splice(index, 1);
                    this.saveTodos();
                    this.renderTodos();
                });

                li.appendChild(checkBox);
                li.appendChild(titleSpan);
                li.appendChild(descSpan);
                li.appendChild(meta);
                li.appendChild(editBtn);
                li.appendChild(deleteBtn);
            }
            this.todolist.appendChild(li);
        });
    }
}