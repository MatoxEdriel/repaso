import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-product',

  imports: [FormsModule],
  templateUrl: './form-product.component.html',
  styleUrls: ['./form-product.component.css']
})
export class FormProductComponent implements OnInit {


  namePractice: string = 'Gabriel!';


  //Evento boolean 
  productBloked: boolean = false;



  saveRegister(): void {
    this.productBloked = true;
  }

  cleanForm(): void {
    this.namePractice = '';
    this.productBloked = false;

  }

  constructor() { }

  ngOnInit() {
  }

}
