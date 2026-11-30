import { Injectable, signal, computed } from '@angular/core';
import { Item } from '../models/item';

// Esdras: Nome da "gaveta" do localStorage onde a lista fica guardada
const CHAVE = 'trocafacil_itens';

@Injectable({ providedIn: 'root' })
export class ItensService {

  // Esdras: CARREGAR: quando o service é criado, a lista já nasce preenchida com o que estava salvo no navegador.
  itens = signal<Item[]>(this.carregar());

  // Esdras: Quantidade de itens concluídos
  totalConcluidos = computed(() => this.itens().filter(i => i.concluido).length);

  adicionar(dados: { nome: string; categoria: string; tipo: 'troca' | 'doacao'; contato: string }) {
    const novo: Item = { ...dados, id: Date.now(), concluido: false, concluidoEm: null };
    this.itens.update(lista => [novo, ...lista]);
    this.salvar(); // Luis: toda alteração na lista é salva logo em seguida
  }

  alternarConcluido(id: number) {
    this.itens.update(lista =>
      lista.map(i =>
        i.id === id
          ? { ...i, concluido: !i.concluido, concluidoEm: !i.concluido ? new Date().toISOString() : null }
          : i
      )
    );
    this.salvar();
  }

  remover(id: number) {
    this.itens.update(lista => lista.filter(i => i.id !== id));
    this.salvar();
  }

  // Luis: SALVAR: o localStorage só guarda texto, então transformamos a lista em texto (JSON.stringify) e gravamos com setItem.
  private salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(this.itens()));
  }

  // Luis: CARREGAR: lemos o texto com getItem e transformamos de volta em lista (JSON.parse). Se não houver nada salvo (primeiro acesso), começa vazia.

  private carregar(): Item[] {
    const texto = localStorage.getItem(CHAVE);
    if (!texto) return [];
    try {
      return JSON.parse(texto);
    } catch {
      return []; 
    }
  }
}