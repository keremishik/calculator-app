import { Component } from '@angular/core';
import { DisplayScreen } from '../display-screen/display-screen';
import { ButtonPanel } from '../button-panel/button-panel';

@Component({
  selector: 'app-calculator',
  imports: [DisplayScreen, ButtonPanel],
  template: `
    <div class="calculator-container">
      <div class="calculator">
        <p>Calculator Component</p>
        <app-display-screen></app-display-screen>
        <app-button-panel></app-button-panel>
      </div>
    </div>
  `,
  styles: `
    .calculator-container {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100vw;
      height: 100vh;
    }
    .calculator {
      background-color: #222831;
      color: #eeeeee;
      border: 5px solid black;
      border-radius: 20px;
      min-height: 500px;
      min-width: 350px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
  `
})
export class Calculator {

}
