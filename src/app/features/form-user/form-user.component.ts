import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-form-user',
  imports: [CommonModule],
  templateUrl: './form-user.component.html',
  styleUrls: ['./form-user.component.css']
})
export class FormUserComponent implements OnInit {


  @Input() HiFather: string = 'heyy there';


  //event
  @Output() Hi = new EventEmitter<string>();


  constructor() { }

  ngOnInit() {
  }

  SendHi() {
    this.Hi.emit(this.HiFather);
  }




  users = [
    { name: 'Gabriel', age: 22 },
    { name: 'Lucia', age: 25 },
    { name: 'Pedro', age: 30 }
  ]

  date = new Date();

}
