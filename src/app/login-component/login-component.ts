import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  public developerName = 'Farhan Ali';
  private developerAge = 25;

  // how to allow multiple data-types to assign to single variable/property
  private developerDetails: number | string | boolean = 'Farhan Ali';
  // smart way to allow multiple data-types to assign to single variable/property just use any keyword and assign any data-type to it.
  private developerDetails2: any = 'Farhan Ali';

  // Signal Properties for Login Process
  email = signal('');
  pasword = signal('');
  loginStatus = signal(false);

  // multiple values signal property
  applicationStatus = signal('under_review');

  // for loop in Angular.
  numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  cardNumbers = [13411, 2343, 3572, 447, 5, 690, 120, 871, 912, 1000, 13411];
  // array of users
  usersOfApplication = [
    { name: 'Farhan Ali', email: 'farhan@gmail.com', password: 'Farhan@123' },
    { name: 'Farman Ali', email: 'farman@gmail.com', password: 'farman@123' },
    { name: 'Furqan Ali', email: 'furqan@gmail.com', password: 'furqan@123' },
    { name: 'Ahsan Ali', email: 'ahsan@gmail.com', password: 'ahsan@123' },
    { name: 'Nouman Ali', email: 'nouman@gmail.com', password: 'nouman@123' },
  ];
  // the above arrays are just simple arrays of objects or arrays of primitive data-types

  // ********************************************
  // but we need a signal property to store the above arrays of objects or arrays of primitive data-types
  usersOfApplication2 = signal([
    { id:1, name: 'Farhan Ali', email: 'farhan@gmail.com', password: 'Farhan@123' },
    { id:2, name: 'Farman Ali', email: 'farman@gmail.com', password: 'farman@123' },
    { id:3, name: 'Furqan Ali', email: 'furqan@gmail.com', password: 'furqan@123' },
    { id:4, name: 'Ahsan Ali', email: 'ahsan@gmail.com', password: 'ahsan@123' },
    { id:5, name: 'Nouman Ali', email: 'nouman@gmail.com', password: 'nouman@123' },
  ]);

  // object of users
  usersOfApplication3 = {
    name: 'Farhan Ali',
    email: 'farhan@gmail.com',
    password: 'Farhan@123',
  };

  // object of users
  usersOfApplication4 = signal({
    name: 'Farhan Ali',
    email: 'farhan@gmail.com',
    password: 'Farhan@123',
  });

  // array of card numbers
  cardNumbers2 = signal([13411, 2343, 3572, 447, 5, 690, 120, 871, 912, 1000]);
  // array of serial numbers
  serialNumbers = signal([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  // ng Model concept
  userAge = signal(0);

  // event binding using button click
  login() {
    // get value of an input field and assign it to a variable
    let username = (<HTMLInputElement>document.getElementById('username')).value;
    alert('Login Successfull!' + username);
  }

  counter = 0;
  incrementCounter() {
    this.counter++;
    if (this.counter > 10) {
      alert('Counter is now: ' + this.counter + ' cannot be greater than 10');
      this.counter = 0;
    }
  }

  decrementCounter() {
    this.counter--;
    if (this.counter <= 0) {
      this.counter = 0;
      alert('Counter is now: ' + this.counter + ' cannot be less than 0');
    }
  }

  resetCounter() {
    this.counter = 0;
  }

  inputHandler(event: any) {
    console.log(event.target.value);
  }

  inputHandler2(event: any) {
    console.log(event);
  }

  // methods in TypeScript
  updateData(value: string) {
    this.developerName = value;
  }

  // Login Process
  emailHandler(event: any) {
    this.email.set(event.target.value);
  }

  passwordHandler(event: any) {
    this.pasword.set(event.target.value);
  }
  loginProcess() {
    if (this.email() === 'farhan@gmail.com' && this.pasword() === 'Farhan@123') {
      this.loginStatus.set(true);
      alert(
        'User having email: ' +
          this.email() +
          ' and password: ' +
          this.pasword() +
          'has been Loged-in Successfull!',
      );
    } else {
      this.loginStatus.set(false);
      alert(
        'User having email: ' +
          this.email() +
          ' and password: ' +
          this.pasword() +
          ' has been Loged-in Failed!',
      );
    }
  }

  // Very Important Beginner Rule
  // Signals work like functions.
  // Always remember:
  // signalName()        // get value
  // signalName.set()    // set value
  // if previous value depends on current value then use update method
  // if previous value doesn't depend on current value then use set method

  logoutProcess() {
    this.loginStatus.set(false);
    this.email.set('');
    this.pasword.set('');
    alert('User has been Loged-out Successfull!');
  }

  applicationStatusHandler(event: any) {
    this.applicationStatus.set(event.target.value);
  }

  // another example of two way binding
  userAgeHandler(event: any) {
    this.userAge.set(event.target.value);
  }
}
