import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-complaints-component',
  imports: [],
  templateUrl: './complaints-component.html',
  styleUrl: './complaints-component.css',
})
export class ComplaintsComponent {
  complaintsCounter = signal(0);
  // we can also set the data type of a signal property
  // complaintsCounter2= signal<number>(0);
  // or may be both can be used
  complaintsCounter2 = signal<number | string>(0);
  // or any data type can be used
  complaintsCounter3 = signal<any>(0);   
  color = 'red';

  // we will use effect method on Angular which is always we call in the constructor
  constructor() {
    effect(() => {
      // to get the value of a signal property
      console.log('Complaints Counter Reached: ' + this.complaintsCounter());
      // effect is special to track the changes of a property in Angular and it will be called automatically.
      // Specially it is used to track the changes of a signal property.
      // Remeber don't use set method to change the value of a signal property in effect .
      if (this.complaintsCounter() <= 0 && this.complaintsCounter() <= 30) {
        this.color = 'red';
      }
      if (this.complaintsCounter() > 30) {
        this.color = 'blue';
      }
    });

    // we can also run many effects in the constructor
    effect(() => {
      if (this.complaintsCounter() > 10) {
        this.color = 'green';
        console.log('Complaints Counter Reached: ' + this.complaintsCounter());
      }
    });
  }

  addComplaint() {
    this.complaintsCounter.set(this.complaintsCounter() + 1);
  }
}
