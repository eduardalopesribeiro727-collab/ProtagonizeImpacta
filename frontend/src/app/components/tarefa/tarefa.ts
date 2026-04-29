import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TarefaService } from '../../services/tarefa';
import { Tarefa } from '../../models/tarefa';

@Component({
  selector: 'app-tarefa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarefa.html'
})
export class TarefaComponent implements OnInit {

  tarefas: Tarefa[] = [];

  novaTarefa: Tarefa = {
    titulo: '',
    descricao: '',
    status: 'Pendente'
  };

  constructor(private service: TarefaService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.tarefas = data);
  }

  add() {
    this.service.create(this.novaTarefa).subscribe(() => {
      this.novaTarefa = { titulo: '', descricao: '', status: 'Pendente' };
      this.load();
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }
}