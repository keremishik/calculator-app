
import { Injectable, input, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Calculator {
  private _currentNum = signal<string>('0');
  private _previousNum = signal<string>('');
  private _operator = signal<string>('');

  private _waitingForOperator = signal<boolean>(false);

  // getters
  readonly currentNum = this._currentNum;
  readonly previousNum = this._previousNum;
  readonly operator = this._operator;
  readonly waitingForOperator = this._waitingForOperator;

  reset() {
    this._currentNum.set('0');
    this._previousNum.set('');
    this._operator.set('');
    this._waitingForOperator.set(false);
  }

  inputNum(num: string) {
    this._currentNum.set(this._currentNum() === '0' ? num : this._currentNum() + num);
    this._waitingForOperator.set(true);
  }

  inputOperator(op: string) {
    this._operator.set(op);

    if (this._previousNum() === '') // 23 + 
    {
      this._previousNum.set(this._currentNum());
      this._currentNum.set('');
      this._waitingForOperator.set(false);
    }
    else  // 23 + 34
    {
      const result = this.calculate(this.previousNum(), this.currentNum(), this.operator());
      this._previousNum.set(String(result));
      this._currentNum.set('0');
      this._waitingForOperator.set(true);
    }
  }

  calculate(x: string, y: string, op: string): number {

    const numX = parseFloat(x);
    const numY = parseFloat(y);

    switch (op) {
      case '+':
        return numX + numY;
      case '−':
        return numX - numY;
      case '×':
        return numX * numY;
      case '÷':
        return numX / numY;
      case '=':
        return numY;
      default:
        throw new Error('Unknown operator');
    }
  }

  getResult() {
    if (this._previousNum() !== '' && this._operator() !== '' && this._currentNum() !== '') {
      const result = this.calculate(this.previousNum(), this.currentNum(), this.operator());
      this._previousNum.set('');
      this._currentNum.set(String(result));
      this._operator.set('');
      this._waitingForOperator.set(false);
    }
  }
}
