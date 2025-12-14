import { Component } from '@angular/core';

import { MenuComponent } from './compartidos/menu/menu.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './compartidos/footer/footer.component';



@Component({
  selector: 'app-root',
  imports: [MenuComponent,RouterOutlet,FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'tp';
}
