import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-employee-component',
  imports: [],
  templateUrl: './employee-component.html',
  // styleUrl: './employee-component.css',

  // styleUrl is used to load the one css file in the component
  // we can also load multiple css files in the same component. like
  styleUrls: ['./employee-component.css', './employee-component2.css'] // styleUrls is used to load multiple css files in the component
})
export class EmployeeComponent {
  // we will learn in this compoent about signals
  // signals are used to store the value of a property.
  // when value changes it gives signal
  developerName = 'Farhan Ali'; // normal property
  developerAge = signal(25); // signal property.
  // define counter signal property
  counter = signal(0);

  // User Input App signal properties
  username = signal('');

  // define height and width
  height = signal(0);
  width = signal(0);
  // compute signals with other signal make everting easy, automatically update when any signal changes.
  // it checks the values of signal properties dependent on it if they change then it will update automatically.
  area = computed(() => this.height() * this.width());

  // creating constructor
  constructor() {
    effect(() => {
      // to get the value of a signal property
      console.log(this.developerAge());
    });
  }

  developerAgeChanged() {
    // change the value of a signal property
    this.developerAge.set(this.developerAge() + 1); // to set new/updated value using set in signal.
  }

  updateCounter() {
    this.counter.set(this.counter() + 1);
    if (this.counter() > 10) {
      alert('Counter is now: ' + this.counter() + ' cannot be greater than 10');
      this.counter.set(0);
    }
  }

  findArea() {
    this.height.set(this.height() + 3);
    this.width.set(this.width() + 3);
  }

  // first counter app.
  // use set method to change the value of a signal property when the value changes and don't depend on the previous value.
  // use update method to change the value of a signal property when the value changes and depend on the previous value.
  incrementCounter() {
    this.counter.update((value) => value + 1);
  }

  decrementCounter() {
    if (this.counter() <= 0) {
      alert('Counter is now: ' + this.counter() + ' cannot be less than 0');
      this.counter.set(0);
    }
    this.counter.update((value) => value - 1);
  }

  resetCounter() {
    this.counter.set(0);
  }

  // user input app
  userNameHandler(event: any) {
    this.username.set(event.target.value);
  }

  resetUsername() {
    this.username.set('');
  }

 

}
