import { TodoItem } from './todoItem';

export class TodoList {
  constructor(public username: string, private todoItems: TodoItem[] = []) {}

  get items(): readonly TodoItem[] {
    return this.todoItems;
  }

  addItem(task: string) {
    this.todoItems.push(new TodoItem(task));
  }
}
