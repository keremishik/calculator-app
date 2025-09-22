import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="app">
      <p>App Component</p>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: `
    .app{
      border: 3px solid #ccc;
    }
  `
})
export class App {

}
