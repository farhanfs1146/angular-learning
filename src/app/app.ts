import { Component, Input, signal } from '@angular/core';
import { LoginComponent } from './login-component/login-component';
import { ComplaintsComponent } from './complaints-component/complaints-component';
import { EmployeeComponent } from './employee-component/employee-component';
import { ToDoList } from './to-do-list/to-do-list';
import { ChildComponent } from './child-component/child-component';

@Component({
  selector: 'app-root',
  // this is the template of the component we are creating here we will use or define our components(with their class names) to display.
  imports: [LoginComponent, ComplaintsComponent, EmployeeComponent, ToDoList, ChildComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // these are called as properties in TypeScript like variables in JavaScript like lets, var etc.
  protected readonly applicationTitle = signal('angluar-demo-project-1');
  protected readonly developerName = 'Farhan Ali';
  formatedApplicationName = 'Angluar Demo Project-1';
  title = 'Angluar Demo Project-1';
  childData = signal('Farhan Ali is a good boy');

  childDataUsers = signal(['Ali', 'Farhan', 'Furqan', 'Ahsan', 'Nouman', 'Ahmad']);
  
  // we will update or add the value of a property using update method and send data through emit method of using child to parent communication.
  childToParentDataUsers = signal([''])

  // we can also create methods in TypeScript
  applicationNameFormated() {
    // use this keyword to change the value of a property
    // this object is used to access the property of the class otherwise it will throw an error or undefined.
    // this.formatedApplicationName = ""
    return this.formatedApplicationName;
  }

  // mostly we use methods to get the value of a property
  DynamicTitle(titleName: string) {
    return (this.title = titleName);
  }

  childDataUsersEmit(newValue: string) {
    console.log(newValue);
    this.childToParentDataUsers.update((value) => [...value, newValue])
  }
}
