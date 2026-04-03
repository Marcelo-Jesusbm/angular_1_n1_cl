import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ProdutoService } from '../produto.service';
import { Produto, ProdutoFormData } from '../../shared/models/produto.model';

interface MensagemFeedback {
  tipo: 'sucesso' | 'erro';
  texto: string;
}

@Component({
  selector: 'app-form-produto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './form-produto.component.html',
  styleUrl: './form-produto.component.css'
})
export class FormProdutoComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  produtoId: number | null = null;
  modo: 'criar' | 'editar' = 'criar';
  salvando = false;
  carregando = false;
  mensagemFeedback: MensagemFeedback | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private produtoService: ProdutoService
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
    this.verificarModo();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private inicializarFormulario(): void {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      descricao: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      preco: [0, [Validators.required, Validators.min(0.01)]],
      estoque: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]], // inteiro
      ativo: [true]
    });
  }

  private verificarModo(): void {
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        if (params['id']) {
          this.produtoId = +params['id'];
          this.modo = 'editar';
          this.carregarProduto(this.produtoId);
        }
      });
  }

  private carregarProduto(id: number): void {
    this.carregando = true;

    this.produtoService.obterPorIdFromApi(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (produto) => {
          this.form.patchValue({
            nome: produto.nome,
            descricao: produto.descricao,
            preco: produto.preco,
            estoque: produto.estoque,
            ativo: produto.ativo
          });
          this.carregando = false;
        },
        (erro) => {
          console.error('Erro ao carregar produto:', erro);
          this.mostrarMensagem('erro', 'Produto não encontrado. Redirecionando...');
          this.carregando = false;
          setTimeout(() => this.router.navigate(['/']), 2000);
        }
      );
  }

  enviar(): void {
    if (this.form.invalid) {
      this.mostrarMensagem('erro', 'Formulário inválido. Verifique os campos.');
      return;
    }

    this.salvando = true;
    const dados: ProdutoFormData = this.form.value;

    if (this.modo === 'criar') {
      this.criarProduto(dados);
    } else if (this.produtoId) {
      this.atualizarProduto(this.produtoId, dados);
    }
  }

  private criarProduto(dados: ProdutoFormData): void {
    this.produtoService.criar(dados)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (novoProduto) => {
          this.mostrarMensagem('sucesso', 'Produto criado com sucesso!');
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 1500);
        },
        (erro) => {
          console.error('Erro ao criar produto:', erro);
          this.mostrarMensagem('erro', 'Falha ao criar produto. Tente novamente.');
          this.salvando = false;
        }
      );
  }

  private atualizarProduto(id: number, dados: ProdutoFormData): void {
    this.produtoService.atualizar(id, dados)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (produtoAtualizado) => {
          this.mostrarMensagem('sucesso', 'Produto atualizado com sucesso!');
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 1500);
        },
        (erro) => {
          console.error('Erro ao atualizar produto:', erro);
          this.mostrarMensagem('erro', 'Falha ao atualizar produto. Tente novamente.');
          this.salvando = false;
        }
      );
  }

  cancelar(): void {
    this.router.navigate(['/']);
  }

  private mostrarMensagem(tipo: 'sucesso' | 'erro', texto: string): void {
    this.mensagemFeedback = { tipo, texto };

    if (tipo === 'erro') {
      // Mensagem de erro fica mais tempo
      setTimeout(() => {
        this.mensagemFeedback = null;
      }, 5000);
    }
  }

  get titulo(): string {
    return this.modo === 'criar' ? 'Novo Produto' : 'Editar Produto';
  }

  get botaoSubmit(): string {
    return this.modo === 'criar' ? 'Criar Produto' : 'Atualizar Produto';
  }

  /**
   * Obtém mensagem de erro de um campo
   */
  obterMensagemErro(nomeControle: string): string {
    const controle = this.form.get(nomeControle);

    if (!controle || !controle.errors) return '';

    const errors = controle.errors;

    if (errors['required']) return `${this.obterLabelCampo(nomeControle)} é obrigatório`;
    if (errors['minlength']) return `Mínimo ${errors['minlength'].requiredLength} caracteres`;
    if (errors['maxlength']) return `Máximo ${errors['maxlength'].requiredLength} caracteres`;
    if (errors['min']) return `Valor mínimo: ${errors['min'].min}`;
    if (errors['pattern']) return 'Valor inválido';

    return 'Campo inválido';
  }

  private obterLabelCampo(campo: string): string {
    const labels: { [key: string]: string } = {
      nome: 'Nome',
      descricao: 'Descrição',
      preco: 'Preço',
      estoque: 'Estoque',
      ativo: 'Status'
    };
    return labels[campo] || campo;
  }

  temErro(nomeControle: string): boolean {
    const controle = this.form.get(nomeControle);
    return !!(controle && controle.invalid && controle.touched);
  }
}

