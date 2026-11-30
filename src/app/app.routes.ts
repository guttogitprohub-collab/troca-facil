import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Impacto } from './pages/impacto/impacto';

export const routes: Routes = [
  { path: '', component: Home },           // Luis: tela principal
  { path: 'impacto', component: Impacto }, // Luis: segunda tela
  { path: '**', redirectTo: '' },          // Luis: qualquer rota inválida volta pra home
];