import { Routes } from '@angular/router';
import { ListaProdutosComponent } from './produtos/lista-produtos/lista-produtos.component';
import { FormProdutoComponent } from './produtos/form-produto/form-produto.component';

export const routes: Routes = [
  {
    path: '',
    component: ListaProdutosComponent
  },
  {
    path: 'produtos/novo',
    component: FormProdutoComponent
  },
  {
    path: 'produtos/editar/:id',
    component: FormProdutoComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
