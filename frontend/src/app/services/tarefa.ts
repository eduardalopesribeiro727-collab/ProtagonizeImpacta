import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Tarefa } from '../models/tarefa';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {

  private api = 'http://localhost:5240/api/tarefas';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Tarefa[]>(this.api);
  }

  create(tarefa: Tarefa) {
    return this.http.post(this.api, tarefa);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}