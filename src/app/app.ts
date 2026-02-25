import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Data, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  number1:number=0;
  number2: number=0;
  znak = '';
  wynik: number|null = null;
  // wynik:number = 0;
  
  private readonly ops: Record<string, (a:number,b:number)=> number|null>={
    '+':(a, b)=> a+b,
    '-':(a, b)=> a-b,
    '*':(a, b)=> a*b,
    '/':(a, b)=> (b===0 ? null : a/b),
  };
  Submit(data:NgForm):void{
    this.number1 = data.value.number1;
    this.number2 = data.value.number2;

    this.wynik = this.ops[this.znak]?.(this.number1,this.number2)??null;
    // switch (this.znak) {
    //   case '*':
    //     this.wynik = this.number1 * this.number2;
    //     break;
    //     case '/':
    //     this.wynik = this.number1 / this.number2;
    //     break;
    //     case '+':
    //     this.wynik = this.number1 + this.number2;
    //     break;
    //     case '-':
    //     this.wynik = this.number1 - this.number2;
    //     break;
    // 
    // }
    
    
    

  }
}
