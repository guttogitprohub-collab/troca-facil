import { Component, input, output } from '@angular/core';
import { Item } from '../../models/item';

@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.html',
})
export class ItemCard {
  // Esdras: Recebe os dados do item do componente pai com input()
  item = input.required<Item>();

  // Esdras: Avisam o pai quando o usuário clica; mandam o id do item
  concluir = output<number>();
  remover = output<number>();
}