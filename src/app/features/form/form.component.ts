import { Component, OnInit } from '@angular/core';
import { FormProductComponent } from "../form-product/form-product.component";
import { FormUserComponent } from "../form-user/form-user.component";

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css'],
  imports: [FormUserComponent],

})
export class FormComponent implements OnInit {


  title: string = 'JCHANGO! '

  monkey = {
    changoName: 'Jordy',
    changoAge: 22
  }


  Hi(name: string) {
    alert(`El componente hijo pidió eliminar a: ${name}`);

  }



  ChangoHi() {
    return 'Hola, soy ' + this.monkey.changoName;
  }


  constructor() { }

  ngOnInit() {
  }

}
