import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { FormComponent } from "../form/form.component";
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [Footer, RouterLink, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
