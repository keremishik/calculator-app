import { Component, inject } from '@angular/core';
import { Calculator } from '../../service/calculator';

@Component({
  selector: 'app-display-screen',
  imports: [],
  template: `
  <div class="display-screen-container">
    <p>{{calculator.previousNum()}} {{calculator.operator()}} {{calculator.currentNum()}}</p>
  </div>
  `,
  styles: [`
    .display-screen-container {
      width: 250px;   /* sabit genişlik */
      height: 80px;   /* sabit yükseklik */
      background: #b2d8b2;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: flex-end; /* yazıyı sağa yasla */
      padding: 0 16px;
    }

    p {
      color: #234f1e;
      font-family: 'Courier New', Courier, monospace;
      font-size: 2em;
      margin: 0; /* fazlalık boşluğu kaldır */
    }
  `]
})
export class DisplayScreen {
  calculator = inject(Calculator);
}
