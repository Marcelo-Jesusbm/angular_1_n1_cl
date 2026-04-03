import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProdutoService } from '../produto.service';
import { Produto } from '../../shared/models/produto.model';

@Component({
  selector: 'app-lista-produtos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-produtos.component.html',
  styleUrl: './lista-produtos.component.css'
})
export class ListaProdutosComponent implements OnInit {
  produtos: Produto[] = [];
  produtoSelecionado: Produto | null = null;

  constructor(private produtoService: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.produtoService.obterTodos().subscribe(produtos => {
      this.produtos = produtos;
    });
  }

  deletarProduto(id: number | undefined): void {
    if (id === undefined) return;

    if (confirm('Tem certeza que deseja deletar este produto?')) {
      this.produtoService.deletar(id);
      this.carregarProdutos();
    }
  }

  selecionarProduto(produto: Produto): void {
    this.produtoSelecionado = this.produtoSelecionado?.id === produto.id ? null : produto;
  }

  isSelecionado(produto: Produto): boolean {
    return this.produtoSelecionado?.id === produto.id;
  }
}

