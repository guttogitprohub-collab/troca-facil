import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItensService } from '../../services/itens';
import { ItemCard } from '../../components/item-card/item-card';

@Component({
  selector: 'app-home',
  imports: [FormsModule, ItemCard], // Luis: O FormsModule é o que habilita o [(ngModel)]
  templateUrl: './home.html',
})
export class Home {
  servico = inject(ItensService); // Luis: O inject pega o service que guarda a lista

  categorias = ['Roupas', 'Livros', 'Eletrônicos', 'Móveis', 'Outros'];

  // Luis: Campos do formulário (ligados com [(ngModel)])
  nome = '';
  categoria = 'Roupas';
  tipo: 'troca' | 'doacao' = 'doacao';
  contato = '';

  adicionar() {
    if (this.nome.trim() === '') return; //Luis: não deixa cadastrar item sem nome
    this.servico.adicionar({
      nome: this.nome.trim(),
      categoria: this.categoria,
      tipo: this.tipo,
      contato: this.contato.trim(),
    });
    this.nome = '';
    this.contato = '';
  }
}