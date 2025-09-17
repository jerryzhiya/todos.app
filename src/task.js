export  default class Task {
    constructor(title, discription, dueDate, priority, checklist) {
        this.title = title;
        this.discription = discription;
        thi.dueDate = dueDate;
        this.priority = priority;
        this.checklist = checklist;
    }
    toggleComplete() {
        this.completed = !this.completed;
    }
}