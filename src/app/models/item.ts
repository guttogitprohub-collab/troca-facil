// Luis: Serve para definir o formato de cada item anunciado
export interface Item {
  id: number;
  nome: string;
  categoria: string;
  tipo: 'troca' | 'doacao';
  contato: string;
  concluido: boolean;          
  concluidoEm: string | null;  
}