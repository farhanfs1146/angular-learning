import { Component, EventEmitter, Input, Output, signal } from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.html',
  styleUrls: ['./child-component.css'],
})
export class ChildComponent {
  // to display or get the data in child component we have to pass the data from parent component to child component
  // we have to use @input decorator to pass data in child component to child component's .ts file by mentioning the name of the property with type & may be default value as undefined
  // this is how can can get or display the data from parent component to child component.
  @Input() childData: string | undefined;
  @Input() user: string | undefined;

  // @Input() is used to pass the data from parent component to child component
  @Output() childDataUsersEmit = new EventEmitter<string>();

  userName11 = signal('');

  getUserName(event: any) {
    this.userName11.set(event.target.value);
    this.childDataUsersEmit.emit(this.userName11()); // or directly this.childDataUsersEmit.emit(event.target.value);
    console.log(event.target.value);
  }

  addUserToParentUsers(event:any){
    this.childDataUsersEmit.emit(this.userName11());
    console.log(event.target.value);
  }
}
