import { Injectable, signal, computed } from '@angular/core';
import { Item } from '../models/item';

// Luis: Nome da "gaveta" do localStorage onde a lista fica guardada
const CHAVE = 'trocafacil_itens';

// Luis: Itens de exemplo: só aparecem no primeiro acesso, quando ainda não
// Luis: existe nada salvo no navegador. Troquem os dados por outros se quiserem.
const ITENS_INICIAIS: Item[] = [
  { id: 1, nome: 'Jaqueta jeans', categoria: 'Roupas', tipo: 'doacao',
    contato: '(71) 90000-0001', concluido: false, concluidoEm: null },
  { id: 2, nome: 'Livro de Cálculo I', categoria: 'Livros', tipo: 'troca',
    contato: 'ana@email.com', concluido: false, concluidoEm: null },
  { id: 3, nome: 'Cadeira de escritório', categoria: 'Móveis', tipo: 'doacao',
    contato: '(71) 90000-0002', concluido: false, concluidoEm: null },
];

@Injectable({ providedIn: 'root' })
export class ItensService {
  // Esdras: CARREGAR: quando o service é criado (o app abriu), a lista já nasce  preenchida com o que estava salvo no navegador.
  itens = signal<Item[]>(this.carregar());

  // Esdras: Quantidade de itens concluídos (usado na tela de impacto)
  totalConcluidos = computed(() => this.itens().filter(i => i.concluido).length);

  adicionar(dados: { nome: string; categoria: string; tipo: 'troca' | 'doacao'; contato: string }) {
    const novo: Item = { ...dados, id: Date.now(), concluido: false, concluidoEm: null };
    this.itens.update(lista => [novo, ...lista]);
    this.salvar(); // Esdras: toda alteração na lista é salva logo em seguida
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

  // Esdras: SALVAR: o localStorage só guarda texto, então transformamos a lista em texto (JSON.stringify) e gravamos com setItem.
  private salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(this.itens()));
  }

  // Esdras: CARREGAR: lemos o texto com getItem e transformamos de volta em lista (JSON.parse). Se não houver nada salvo (primeiro acesso), começa com os itens de exemplo.
  private carregar(): Item[] {
    const texto = localStorage.getItem(CHAVE);
    if (!texto) return ITENS_INICIAIS;
    try {
      return JSON.parse(texto);
    } catch {
      return [];
    }
  }
}