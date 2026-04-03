import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError } from 'rxjs';
import { Produto, ProdutoPageResponse } from '../shared/models/produto.model';
import { of } from 'rxjs';

/**
 * Serviço de gerenciamento de Produtos
 *
 * Suporta:
 * - Consumo de API Spring Boot via HttpClient
 * - Fallback para localStorage quando API não estiver disponível
 * - Observable Pattern com BehaviorSubject
 * - CRUD completo (Create, Read, Update, Delete)
 */
@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  /**
   * URL base da API Spring Boot
   * Pode ser configurada via environment ou variável de ambiente
   */
  private apiUrl = '/api/produtos'; // http://localhost:8080/api/produtos

  private produtosSubject = new BehaviorSubject<Produto[]>(this.carregarDoDados());
  public produtos$ = this.produtosSubject.asObservable();

  private proximoId = 1;

  constructor(private http: HttpClient) {
    this.inicializarIds();
  }

  private inicializarIds(): void {
    const produtos = this.produtosSubject.value;
    if (produtos.length > 0) {
      this.proximoId = Math.max(...produtos.map(p => p.id || 0)) + 1;
    }
  }

  /**
   * Configura a URL da API (útil para diferentes ambientes)
   *
   * @param url - URL base da API do backend
   * @example this.produtoService.setApiUrl('http://localhost:8080/api/produtos')
   */
  setApiUrl(url: string): void {
    this.apiUrl = url;
  }

  /**
   * Obtém todos os produtos
   * Tenta consumir da API primeiro, com fallback para localStorage
   *
   * @returns Observable<Produto[]> - Array de produtos
   */
  obterTodos(): Observable<Produto[]> {
    // Se quiser consumir apenas do localStorage, descomente a linha abaixo:
    // return this.produtos$;

    // Para consumir da API com fallback:
    return this.http.get<Produto[]>(this.apiUrl).pipe(
      tap(produtos => {
        // Atualiza o BehaviorSubject com dados da API
        this.produtosSubject.next(produtos);
      }),
      catchError(error => {
        // Fallback para localStorage se a API não responder
        console.warn('Falha ao conectar à API, usando dados locais', error);
        return this.produtos$;
      })
    );
  }

  /**
   * Obtém um produto pelo ID
   * Tenta consumir da API primeiro
   *
   * @param id - ID do produto
   * @returns Produto | undefined - Produto encontrado ou undefined
   */
  obterPorId(id: number): Produto | undefined {
    return this.produtosSubject.value.find(p => p.id === id);
  }

  /**
   * Obtém um produto pelo ID via API
   * Usado no formulário de edição
   *
   * @param id - ID do produto
   * @returns Observable<Produto> - Produto da API
   */
  obterPorIdFromApi(id: number): Observable<Produto> {
    return this.http.get<Produto>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        // Fallback para dados locais
        console.warn(`Falha ao buscar produto ${id} da API`, error);
        const produto = this.obterPorId(id);
        return produto ? of(produto) : throwError(() => error);
      })
    );
  }

  /**
   * Cria um novo produto
   * Envia para API e atualiza localStorage como fallback
   *
   * @param produto - Dados do novo produto (sem ID)
   * @returns Observable<Produto> - Produto criado com ID
   */
  criar(produto: Omit<Produto, 'id'>): Observable<Produto> {
    // Tenta enviar para API
    return this.http.post<Produto>(this.apiUrl, produto).pipe(
      tap(novoProduto => {
        // Atualiza estado local
        const produtosAtuais = this.produtosSubject.value;
        this.produtosSubject.next([...produtosAtuais, novoProduto]);
        this.salvarNoDados();
      }),
      catchError(error => {
        // Fallback: cria localmente
        console.warn('Falha ao criar produto na API, criando localmente', error);
        const novoProduto: Produto = {
          ...produto,
          id: this.proximoId++
        };
        const produtosAtuais = this.produtosSubject.value;
        this.produtosSubject.next([...produtosAtuais, novoProduto]);
        this.salvarNoDados();
        return of(novoProduto);
      })
    );
  }

  /**
   * Atualiza um produto existente
   * Envia para API e atualiza localStorage como fallback
   *
   * @param id - ID do produto
   * @param produto - Dados atualizados (sem ID)
   * @returns Observable<Produto> - Produto atualizado
   */
  atualizar(id: number, produto: Omit<Produto, 'id'>): Observable<Produto> {
    // Tenta enviar para API
    return this.http.put<Produto>(`${this.apiUrl}/${id}`, produto).pipe(
      tap(produtoAtualizado => {
        // Atualiza estado local
        const produtosAtuais = this.produtosSubject.value;
        const indice = produtosAtuais.findIndex(p => p.id === id);
        if (indice !== -1) {
          produtosAtuais[indice] = { ...produtosAtuais[indice], ...produto, id };
          this.produtosSubject.next([...produtosAtuais]);
          this.salvarNoDados();
        }
      }),
      catchError(error => {
        // Fallback: atualiza localmente
        console.warn('Falha ao atualizar produto na API, atualizando localmente', error);
        const produtosAtuais = this.produtosSubject.value;
        const indice = produtosAtuais.findIndex(p => p.id === id);
        if (indice !== -1) {
          const produtoAtualizado = { ...produtosAtuais[indice], ...produto, id };
          produtosAtuais[indice] = produtoAtualizado;
          this.produtosSubject.next([...produtosAtuais]);
          this.salvarNoDados();
          return of(produtoAtualizado);
        }
        throw error;
      })
    );
  }

  /**
   * Deleta um produto
   * Envia para API e atualiza localStorage como fallback
   *
   * @param id - ID do produto a deletar
   * @returns Observable<void> - Confirmação de deleção
   */
  deletar(id: number): Observable<void> {
    // Tenta deletar na API
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        // Atualiza estado local
        const produtosAtuais = this.produtosSubject.value;
        const produtosFiltrados = produtosAtuais.filter(p => p.id !== id);
        this.produtosSubject.next(produtosFiltrados);
        this.salvarNoDados();
      }),
      catchError(error => {
        // Fallback: deleta localmente
        console.warn('Falha ao deletar produto da API, deletando localmente', error);
        const produtosAtuais = this.produtosSubject.value;
        const produtosFiltrados = produtosAtuais.filter(p => p.id !== id);
        this.produtosSubject.next(produtosFiltrados);
        this.salvarNoDados();
        return of(undefined);
      })
    );
  }

  /**
   * Salva os produtos no localStorage
   * Usado como fallback quando API não está disponível
   */
  private salvarNoDados(): void {
    const produtos = this.produtosSubject.value;
    localStorage.setItem('produtos', JSON.stringify(produtos));
  }

  /**
   * Carrega os produtos do localStorage
   * Usado na inicialização da aplicação
   */
  private carregarDoDados(): Produto[] {
    const dadosSalvos = localStorage.getItem('produtos');

    if (dadosSalvos) {
      try {
        return JSON.parse(dadosSalvos);
      } catch {
        return this.obterDadosPadroes();
      }
    }

    return this.obterDadosPadroes();
  }

// ...existing code...

  /**
   * Obtém produtos com paginação, busca e ordenação
   *
   * @param pagina - Número da página (0-indexed)
   * @param tamanho - Tamanho da página
   * @param nome - Termo de busca por nome (opcional)
   * @param ordenarPor - Campo para ordenação (nome, preco, estoque)
   * @param direcao - Direção da ordenação (asc, desc)
   * @returns Observable<ProdutoPageResponse> - Resposta paginada
   */
  obterPaginado(
    pagina: number = 0,
    tamanho: number = 10,
    nome: string = '',
    ordenarPor: string = 'nome',
    direcao: 'asc' | 'desc' = 'asc'
  ): Observable<ProdutoPageResponse> {
    let url = `${this.apiUrl}?page=${pagina}&size=${tamanho}&sort=${ordenarPor},${direcao}`;

    if (nome) {
      url += `&nome=${encodeURIComponent(nome)}`;
    }

    return this.http.get<ProdutoPageResponse>(url).pipe(
      tap(resposta => {
        console.log('Produtos paginados recebidos:', resposta);
      }),
      catchError(error => {
        console.warn('Falha ao obter produtos paginados da API, usando dados locais', error);
        // Fallback para dados locais com filtro
        return this.obterPaginadoLocal(pagina, tamanho, nome, ordenarPor, direcao);
      })
    );
  }

  /**
   * Obtém produtos paginados do localStorage
   * Usado como fallback quando API não responde
   */
  private obterPaginadoLocal(
    pagina: number,
    tamanho: number,
    nome: string,
    ordenarPor: string,
    direcao: 'asc' | 'desc'
  ): Observable<ProdutoPageResponse> {
    let produtos = [...this.produtosSubject.value];

    // Filtrar por nome
    if (nome) {
      produtos = produtos.filter(p =>
        p.nome.toLowerCase().includes(nome.toLowerCase())
      );
    }

    // Ordenar
    produtos.sort((a, b) => {
      let aVal: any = a[ordenarPor as keyof Produto];
      let bVal: any = b[ordenarPor as keyof Produto];

      if (aVal < bVal) return direcao === 'asc' ? -1 : 1;
      if (aVal > bVal) return direcao === 'asc' ? 1 : -1;
      return 0;
    });

    // Paginar
    const inicio = pagina * tamanho;
    const fim = inicio + tamanho;
    const conteudo = produtos.slice(inicio, fim);

    const resposta: ProdutoPageResponse = {
      conteudo,
      totalElementos: produtos.length,
      tamanho,
      numero: pagina,
      totalPaginas: Math.ceil(produtos.length / tamanho)
    };

    return of(resposta);
   }

  /**
   * Retorna dados padrão de exemplo
   * Usado na primeira execução
   */
  private obterDadosPadroes(): Produto[] {
    return [
      {
        id: 1,
        nome: 'Notebook',
        descricao: 'Notebook profissional 15 polegadas',
        preco: 3500.00,
        estoque: 10,
        ativo: true
      },
      {
        id: 2,
        nome: 'Mouse sem fio',
        descricao: 'Mouse wireless óptico',
        preco: 45.90,
        estoque: 50,
        ativo: true
      },
      {
        id: 3,
        nome: 'Teclado Mecânico',
        descricao: 'Teclado mecânico RGB',
        preco: 250.00,
        estoque: 25,
        ativo: true
      }
    ];
  }
}

