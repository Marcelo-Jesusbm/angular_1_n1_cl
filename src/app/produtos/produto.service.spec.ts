import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';

import { ProdutoService } from './produto.service';
import { Produto, ProdutoPageResponse } from '../shared/models/produto.model';

describe('ProdutoService', () => {
  let service: ProdutoService;
  let httpMock: HttpTestingController;

  const apiUrl = '/api/produtos';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProdutoService]
    });

    service = TestBed.inject(ProdutoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  // ========================
  // OBTER TODOS
  // ========================
  it('deve buscar todos os produtos', async () => {
    const produtos: Produto[] = [
      { id: 1, nome: 'Notebook', descricao: 'Produto teste', preco: 100, estoque: 5, ativo: true }
    ];

    const promise = firstValueFrom(service.obterTodos());

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(produtos);

    const resultado = await promise;

    expect(resultado.length).toBe(1);
    expect(resultado[0].nome).toBe('Notebook');
  });

  // ========================
  // OBTER POR ID
  // ========================
  it('deve buscar produto por id', async () => {
    const produto: Produto = {
      id: 1,
      nome: 'Notebook',
      descricao: 'Produto teste',
      preco: 100,
      estoque: 5,
      ativo: true
    };

    const promise = firstValueFrom(service.obterPorIdFromApi(1));

    const req = httpMock.expectOne(`${apiUrl}/1`);
    req.flush(produto);

    const resultado = await promise;

    expect(resultado.id).toBe(1);
  });

  // ========================
  // CRIAR
  // ========================
  it('deve criar produto', async () => {
    const novoProduto = {
      nome: 'Produto Novo',
      descricao: 'Desc',
      preco: 100,
      estoque: 10,
      ativo: true
    };

    const promise = firstValueFrom(service.criar(novoProduto));

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');

    req.flush({ id: 1, ...novoProduto });

    const resultado = await promise;

    expect(resultado.id).toBe(1);
  });

  // ========================
  // PAGINAÇÃO
  // ========================
  it('deve buscar produtos paginados', async () => {
    const resposta: ProdutoPageResponse = {
      conteudo: [],
      totalElementos: 0,
      tamanho: 10,
      numero: 0,
      totalPaginas: 0
    };

    const promise = firstValueFrom(
      service.obterPaginado(0, 10, '', 'nome', 'asc')
    );

    const req = httpMock.expectOne(req =>
      req.url.includes(apiUrl) && req.url.includes('page=0')
    );

    req.flush(resposta);

    const resultado = await promise;

    expect(resultado.totalElementos).toBe(0);
  });

  // ========================
  // ERRO + SPY
  // ========================
  it('deve logar erro', async () => {
    spyOn(console, 'warn');

    const promise = firstValueFrom(service.obterTodos());

    const req = httpMock.expectOne(apiUrl);
    req.error(new ErrorEvent('Erro'));

    const resultado = await promise;

    expect(Array.isArray(resultado)).toBeTrue();
    expect(console.warn).toHaveBeenCalled();
  });

  // ========================
  // LOCAL STORAGE
  // ========================
  it('deve salvar no localStorage', async () => {
    spyOn(window.localStorage, 'setItem');

    const novoProduto = {
      nome: 'Teste',
      descricao: 'Desc',
      preco: 100,
      estoque: 10,
      ativo: true
    };

    const promise = firstValueFrom(service.criar(novoProduto));

    const req = httpMock.expectOne(apiUrl);
    req.flush({ id: 1, ...novoProduto });

    await promise;

    expect(window.localStorage.setItem).toHaveBeenCalled();
  });
});
