import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-to-do-list',
  imports: [],
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.css',
})
export class ToDoList {
  // we work in this class to create a to-do list.
  myList = signal([
    'Learn Angular 8',
    'Learn Angular 9',
    'Learn Angular 10',
    'Learn Angular 11',
    'Learn Angular 12',
    'Learn Angular 13',
    'Learn Angular 14',
    'Learn Angular 15',
  ]);

  myObjList = signal([
    { id: 1, taskName: 'Learn Angular 8', isCompleted: false },
    { id: 2, taskName: 'Learn Angular 9', isCompleted: false },
    { id: 3, taskName: 'Learn Angular 10', isCompleted: false },
    { id: 4, taskName: 'Learn Angular 11', isCompleted: false },
    { id: 5, taskName: 'Learn Angular 12', isCompleted: false },
    { id: 6, taskName: 'Learn Angular 13', isCompleted: false },
    { id: 7, taskName: 'Learn Angular 14', isCompleted: false },
    { id: 8, taskName: 'Learn Angular 15', isCompleted: false },
  ]);

  newTask = signal('');
  editIndex = signal<number | null>(null);

  // we will collect as title and then add then add it to the list with other tasks of list.
  newTitle = signal('');

  toggleStatus(id: number) {
    const updated = this.myObjList().map((task) =>
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
    );

    this.myObjList.set(updated);
  }

  deleteObjTask(id: number) {
    // Keep everything EXCEPT the index or id of item I want to delete”
    // now updated array will be returned to myObjList signal property and it will be updated.

    // I am saying: “I don’t need the value/item with this id in the list”
    const updated = this.myObjList().filter((task) => task.id !== id);
    // update the list with updated array of tasks.
    // it means we're not deleting tasks list directly, we're updating it the existing list which will be returned according to filter method logic returned array.
    this.myObjList.set(updated); // What this does: it will replace old list with new/updated list // triggers UI update // Angular re-renders automatically.
  }

  addObjTask() {
    const value = this.newTask().trim();
    if (!value) return;

    const newItem = {
      id: Date.now(),
      taskName: value,
      isCompleted: false,
    };

    this.myObjList.set([...this.myObjList(), newItem]);
    this.newTask.set('');
  }

  onTaskInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.newTask.set(input.value);
  }

  newTitleHandler(event: any) {
    // one important check: we need to make sure that we are not adding empty string to the list.
    const rawTitle = event.target.value;
    if (rawTitle.trim() === '' || rawTitle.trim() === null || rawTitle === undefined) {
      this.newTitle.set('');
      return;
    }
    this.newTitle.set(event.target.value);
  }

  addNewTask() {
    // alert('New Task has been added: ' + this.newTitle()); // successfully collected the value of new title using INPUT field.
    //  now we will select/collect the existing object of list and add the new title with other propeties of list.

    // one important check: we need to make sure that we are not adding empty string to the list.
    if (!this.newTitle()) return;

    const newItem = {
      id: this.myObjList().length + 1,
      taskName: this.newTitle(),
      isCompleted: false,
    };
    this.myObjList.update((list) => [...list, newItem]);
    this.newTitle.set('');
  }
}
