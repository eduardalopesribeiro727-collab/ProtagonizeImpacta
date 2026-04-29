import { Component } from '@angular/core';
import { TarefaComponent } from './components/tarefa/tarefa';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TarefaComponent],
  templateUrl: './app.html'
})
export class App {
}