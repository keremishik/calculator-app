import { Component, inject } from '@angular/core';
import { Calculator } from '../../service/calculator';

@Component({
  selector: 'app-button-panel',
  standalone: true,
  template: `
    <table>
      @for (row of KeyLayout; track row) {
        <tr>
          @for (key of row; track key) {
            <td>
              <button (click)="handleInput(key)">{{ key }}</button>
            </td>
          }
        </tr>
      }
    </table>
  `,
  styles: [`
    table {
      margin: auto;
    }
    button {
      width: 40px;
      height: 40px;
      margin: 4px;
      font-size: 18px;
    }
  `],
  imports: []
})
export class ButtonPanel {

  calculator = inject(Calculator);

  operators: string[] = ['+', '−', '×', '÷'];

  readonly KeyLayout = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '−'],
    ['0', '=', '+', 'C']
  ];

  handleInput(key: string) {
    if (this.operators.includes(key))
    {
      this.calculator.inputOperator(key);
    } 
    else if (key === 'C')
    {
      this.calculator.reset();
    }
    else if (key === '=')
    {
      this.calculator.getResult();
    }
    else
    {
      this.calculator.inputNum(key);
    }
  }
}
