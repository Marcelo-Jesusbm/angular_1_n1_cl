/**
 * EXEMPLO: Componente Lista Produtos Atualizado
 * 
 * Este arquivo mostra como usar o serviço ProdutoService atualizado
 * com suporte a HttpClient e tratamento de erros.
 * 
 * Arquivo: src/app/produtos/lista-produtos/lista-produtos.component.ts
 */

import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Produto } from '../../shared/models/produto.model';
import { ProdutoService } from '../produto.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-produtos',
  imports: [CommonModule],
  templateUrl: './lista-produtos.component.html',
  styleUrl: './lista-produtos.component.css',
  standalone: true
})
export class ListaProdutosComponent implements OnInit, OnDestroy {
  /** Array de produtos carregados */
  produtos: Produto[] = [];

  /** Flag para mostrar loading spinner */
  carregando = false;

  /** Mensagem de erro para exibir */
  erro: string | null = null;

  /** Produto atualmente selecionado */
  produtoSelecionado: Produto | null = null;

  /** Subject para unsubscribe automático */
  private destroy$ = new Subject<void>();

  constructor(
    private produtoService: ProdutoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Carrega todos os produtos da API (com fallback para localStorage)
   */
  carregarProdutos(): void {
    this.carregando = true;
    this.erro = null;

    // Subscribe com pipe takeUntil para auto-unsubscribe
    this.produtoService.obterTodos()
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (produtos) => {
          console.log('Produtos carregados:', produtos);
          this.produtos = produtos;
          this.carregando = false;
        },
        (erro) => {
          console.error('Erro ao carregar produtos:', erro);
          this.erro = 'Falha ao carregar produtos. Tente novamente.';
          this.carregando = false;
        }
      );
  }

  /**
   * Seleciona um produto para edição ou deleção
   */
  selecionarProduto(produto: Produto): void {
    this.produtoSelecionado = produto;
  }

  /**
   * Navega para a página de edição do produto
   */
  editar(produto: Produto): void {
    if (produto.id) {
      this.router.navigate(['/produtos/editar', produto.id]);
    }
  }

  /**
   * Deleta um produto com confirmação
   */
  deletar(produto: Produto): void {
    if (!produto.id) return;

    if (confirm(`Tem certeza que deseja deletar "${produto.nome}"?`)) {
      this.carregando = true;
      this.erro = null;

      this.produtoService.deletar(produto.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe(
          () => {
            console.log('Produto deletado com sucesso');
            this.carregarProdutos(); // Recarrega a lista
          },
          (erro) => {
            console.error('Erro ao deletar produto:', erro);
            this.erro = 'Falha ao deletar produto. Tente novamente.';
            this.carregando = false;
          }
        );
    }
  }

  /**
   * Navega para criar novo produto
   */
  novoProduto(): void {
    this.router.navigate(['/produtos/novo']);
  }

  /**
   * Retorna a cor do badge baseado no status
   */
  getStatusBadgeClass(ativo: boolean): string {
    return ativo ? 'badge-success' : 'badge-danger';
  }

  /**
   * Retorna o texto do status
   */
  getStatusTexto(ativo: boolean): string {
    return ativo ? 'Ativo' : 'Inativo';
  }
}

/**
 * EXEMPLO: Componente Formulário Produto Atualizado
 * 
 * Arquivo: src/app/produtos/form-produto/form-produto.component.ts
 */

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Produto, ProdutoFormData, PRODUTO_VALIDACAO } from '../../shared/models/produto.model';
import { ProdutoService } from '../produto.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-produto',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-produto.component.html',
  styleUrl: './form-produto.component.css',
  standalone: true
})
export class FormProdutoComponent implements OnInit {
  /** Formulário de produto */
  formulario: FormGroup;

  /** Modo: 'criar' ou 'editar' */
  modo: 'criar' | 'editar' = 'criar';

  /** ID do produto em edição */
  produtoId: number | null = null;

  /** Flag para mostrar loading */
  salvando = false;

  /** Mensagem de erro */
  erro: string | null = null;

  /** Subject para unsubscribe */
  private destroy$ = new Subject<void>();

  constructor(
    private produtoService: ProdutoService,
    private formBuilder: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.formulario = this.criarFormulario();
  }

  ngOnInit(): void {
    this.verificarModo();
  }

  /**
   * Cria o formulário com validações
   */
  private criarFormulario(): FormGroup {
    return this.formBuilder.group({
      nome: [
        '',
        [
          Validators.required,
          Validators.minLength(PRODUTO_VALIDACAO.nome.minLength),
          Validators.maxLength(PRODUTO_VALIDACAO.nome.maxLength)
        ]
      ],
      descricao: [
        '',
        [
          Validators.required,
          Validators.minLength(PRODUTO_VALIDACAO.descricao.minLength),
          Validators.maxLength(PRODUTO_VALIDACAO.descricao.maxLength)
        ]
      ],
      preco: [
        '',
        [
          Validators.required,
          Validators.min(PRODUTO_VALIDACAO.preco.min),
          Validators.max(PRODUTO_VALIDACAO.preco.max)
        ]
      ],
      estoque: [
        '',
        [
          Validators.required,
          Validators.min(PRODUTO_VALIDACAO.estoque.min),
          Validators.max(PRODUTO_VALIDACAO.estoque.max)
        ]
      ],
      ativo: [true, Validators.required]
    });
  }

  /**
   * Verifica se está criando ou editando
   */
  private verificarModo(): void {
    this.activatedRoute.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        if (params['id']) {
          this.modo = 'editar';
          this.produtoId = params['id'];
          this.carregarProduto(this.produtoId);
        }
      });
  }

  /**
   * Carrega os dados do produto para edição
   */
  private carregarProduto(id: number): void {
    this.produtoService.obterPorIdFromApi(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (produto) => {
          this.preencherFormulario(produto);
        },
        (erro) => {
          console.error('Erro ao carregar produto:', erro);
          this.erro = 'Produto não encontrado';
          setTimeout(() => this.router.navigate(['/']), 2000);
        }
      );
  }

  /**
   * Preenche o formulário com dados do produto
   */
  private preencherFormulario(produto: Produto): void {
    this.formulario.patchValue({
      nome: produto.nome,
      descricao: produto.descricao,
      preco: produto.preco,
      estoque: produto.estoque,
      ativo: produto.ativo
    });
  }

  /**
   * Submete o formulário (cria ou atualiza)
   */
  submeter(): void {
    if (this.formulario.invalid) {
      this.erro = 'Preencha todos os campos corretamente';
      return;
    }

    this.salvando = true;
    this.erro = null;

    const dados: ProdutoFormData = this.formulario.value;

    if (this.modo === 'criar') {
      this.criarProduto(dados);
    } else if (this.produtoId) {
      this.atualizarProduto(this.produtoId, dados);
    }
  }

  /**
   * Cria um novo produto
   */
  private criarProduto(dados: ProdutoFormData): void {
    this.produtoService.criar(dados)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (novoProduto) => {
          console.log('Produto criado com sucesso:', novoProduto);
          this.router.navigate(['/']);
        },
        (erro) => {
          console.error('Erro ao criar produto:', erro);
          this.erro = 'Falha ao criar produto. Tente novamente.';
          this.salvando = false;
        }
      );
  }

  /**
   * Atualiza um produto existente
   */
  private atualizarProduto(id: number, dados: ProdutoFormData): void {
    this.produtoService.atualizar(id, dados)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (produtoAtualizado) => {
          console.log('Produto atualizado com sucesso:', produtoAtualizado);
          this.router.navigate(['/']);
        },
        (erro) => {
          console.error('Erro ao atualizar produto:', erro);
          this.erro = 'Falha ao atualizar produto. Tente novamente.';
          this.salvando = false;
        }
      );
  }

  /**
   * Cancela e volta para a listagem
   */
  cancelar(): void {
    this.router.navigate(['/']);
  }

  /**
   * Helper para verificar erro em um campo
   */
  temErro(nomeControle: string, tipo: string): boolean {
    const controle = this.formulario.get(nomeControle);
    return !!(controle && controle.hasError(tipo) && controle.touched);
  }

  /**
   * Obtém mensagem de erro para um campo
   */
  obterMensagemErro(nomeControle: string): string {
    const controle = this.formulario.get(nomeControle);
    
    if (controle?.hasError('required')) {
      return 'Campo obrigatório';
    }
    if (controle?.hasError('minlength')) {
      return `Mínimo ${controle.errors?.['minlength'].requiredLength} caracteres`;
    }
    if (controle?.hasError('maxlength')) {
      return `Máximo ${controle.errors?.['maxlength'].requiredLength} caracteres`;
    }
    if (controle?.hasError('min')) {
      return `Valor mínimo: ${controle.errors?.['min'].min}`;
    }
    if (controle?.hasError('max')) {
      return `Valor máximo: ${controle.errors?.['max'].max}`;
    }
    
    return 'Valor inválido';
  }
}

/**
 * OBSERVAÇÕES IMPORTANTES:
 * 
 * 1. OBSERVABLES vs VOID
 *    - Antes: criar(), atualizar(), deletar() retornavam void
 *    - Agora: Retornam Observable<Resultado>
 *    - Você DEVE fazer subscribe para disparar a requisição
 * 
 * 2. UNSUBSCRIBE AUTOMÁTICO
 *    - Use pipe(takeUntil(this.destroy$)) para auto-unsubscribe
 *    - No ngOnDestroy(), chame this.destroy$.next() e complete()
 *    - Evita memory leaks
 * 
 * 3. TRATAMENTO DE ERROS
 *    - A requisição HTTP está em try/catch interno
 *    - Se falhar, faz fallback para localStorage
 *    - Sempre notifique o usuário sobre erros
 * 
 * 4. TIPO SEGURO
 *    - Interfaces Produto e ProdutoFormData garantem type-safety
 *    - Validações no formulário com Validators do Angular
 *    - Constantes PRODUTO_VALIDACAO centralizadas
 * 
 * 5. LOADING STATE
 *    - Use flags como carregando, salvando para UI feedback
 *    - Desabilite botões durante operações
 *    - Mostra spinner enquanto requisição
 * 
 * 6. ERROS
 *    - Capture e exiba mensagens amigáveis
 *    - Nunca expose detalhes técnicos ao usuário
 *    - Log erros no console para debugging
 */

