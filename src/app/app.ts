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
  wynik?:number|string;
  Submit(data:NgForm):void{
    this.number1 = data.value.number1;
    this.number2 = data.value.number2;

    
    switch (this.znak) {
      case '*':
        this.wynik = this.number1 * this.number2;
        break;
        case '/':
          if(this.number2 !== 0){
        this.wynik = this.number1 / this.number2;
      } else {
        this.wynik = 'Nie można dzielić przez zero';
      }
        break;
        case '+':
        this.wynik = this.number1 + this.number2;
        break;
        case '-':
        this.wynik = this.number1 - this.number2;
        break;
    
    }
    
    
    

  }
}
