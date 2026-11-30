import { Component, computed, inject } from '@angular/core';
import { ItensService } from '../../services/itens';

@Component({
  selector: 'app-impacto',
  templateUrl: './impacto.html',
})
export class Impacto {
  servico = inject(ItensService);

  // Esdras: Peso médio ESTIMADO (kg) de cada categoria. São valores aproximados,
  // Esdras: definidos por nós apenas para dar uma noção do impacto.
  pesos: Record<string, number> = {
    Roupas: 0.5, Livros: 0.4, 'Eletrônicos': 1.5, 'Móveis': 10, Outros: 1,
  };

  metaSemanal = 3; // Esdras: meta: concluir 3 trocas/doações por semana

  dicas = [
    'Antes de comprar algo novo, pergunte se alguém do seu bairro não está doando.',
    'Roupa que não serve mais pode vestir outra pessoa. Doe!',
    'Livros parados na estante ganham vida nova quando são trocados.',
    'Eletrônicos nunca devem ir para o lixo comum. Doe ou leve a um ponto de coleta.',
    'Um móvel reaproveitado evita o descarte de dezenas de quilos de material.',
  ];

  // Esdras: A dica muda a cada dia do mês
  dicaDoDia = this.dicas[new Date().getDate() % this.dicas.length];

  concluidos = computed(() => this.servico.itens().filter(i => i.concluido));

  // Esdras: Soma o peso estimado de cada item concluído
  kgEvitados = computed(() =>
    this.concluidos().reduce((soma, i) => soma + (this.pesos[i.categoria] ?? 1), 0)
  );

  // Esdras: Conta só os concluídos nos últimos 7 dias
  concluidosNaSemana = computed(() => {
    const limite = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return this.concluidos().filter(
      i => i.concluidoEm && new Date(i.concluidoEm).getTime() >= limite
    ).length;
  });

  progresso = computed(() =>
    Math.min(100, Math.round((this.concluidosNaSemana() / this.metaSemanal) * 100))
  );
}