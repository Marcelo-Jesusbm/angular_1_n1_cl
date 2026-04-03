# 🗺️ Fluxo da Aplicação CRUD de Produtos

## Fluxo Geral

```
┌─────────────────────────────────────────────────────────────┐
│              APLICAÇÃO ANGULAR - CRUD PRODUTOS              │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────┴───────────┐
                │                       │
        ┌───────▼─────────┐    ┌───────▼─────────┐
        │ LISTA PRODUTOS  │    │ FORM PRODUTO    │
        │ (View Produtos) │    │ (Novo/Editar)   │
        └───────┬─────────┘    └───────┬─────────┘
                │                      │
                └──────────┬───────────┘
                           │
                    ┌──────▼──────┐
                    │   SERVICE   │
                    │  (CRUD Ops) │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ LOCAL STORAGE
                    │ (Persistência)
                    └─────────────┘
```

## Fluxo de Rotas

```
http://localhost:4200/
    │
    ├─► "/" ◄──────────────────────────► ListaProdutosComponent
    │       (Rota padrão - listagem)     └─► Mostra todos os produtos
    │
    ├─► "/produtos/novo" ◄───────────► FormProdutoComponent
    │   (Criar novo)                    └─► Modo: CRIAR
    │
    └─► "/produtos/editar/:id" ◄─────► FormProdutoComponent
        (Editar existente)              └─► Modo: EDITAR
                                            └─► Carrega dados do ID
```

## Fluxo de Operações CRUD

### 1️⃣ CRIAR (CREATE)

```
┌──────────────────┐
│  NOVO PRODUTO    │
│  Button: "+"     │
└────────┬─────────┘
         │
         ▼
┌─────────────────────────────┐
│ FormProdutoComponent        │
│ (modo: 'criar')             │
│                             │
│ Formulário vazio pronto     │
│ para entrada de dados       │
└────────┬────────────────────┘
         │
    Usuario preenche
         │
         ▼
┌────────────────────────────────┐
│ Validação Reactive Forms       │
│ • Nome: min 3 chars ✓          │
│ • Descricção: min 10 chars ✓   │
│ • Preço: > 0 ✓                 │
│ • Estoque: >= 0 ✓              │
│ • Ativo: boolean ✓             │
└────────┬─────────────────────┘
         │
    Clica "Criar Produto"
         │
         ▼
┌──────────────────────────┐
│ produtoService.criar()   │
│                          │
│ ① Gera novo ID          │
│ ② Cria objeto Produto   │
│ ③ Adiciona ao array     │
│ ④ Emite novo valor      │
│ ⑤ Salva em localStorage │
└────────┬─────────────────┘
         │
         ▼
┌────────────────────┐
│ Redireciona para / │
│ (volta à listagem) │
└────────┬───────────┘
         │
         ▼
┌────────────────────────┐
│ Produto aparece        │
│ na lista com sucesso   │
└────────────────────────┘
```

### 2️⃣ LEITURA (READ)

```
┌──────────────────────────────┐
│ ListaProdutosComponent       │
│ ngOnInit()                   │
└────────┬─────────────────────┘
         │
         ▼
┌────────────────────────────────┐
│ produtoService.obterTodos()    │
│                                │
│ Retorna Observable<Produto[]>  │
│ com dados do localStorage      │
└────────┬─────────────────────┘
         │
      subscribe
         │
         ▼
┌────────────────────────┐
│ Array de Produtos      │
│ armazenado em          │
│ this.produtos[]        │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│ *ngFor renderiza       │
│ cards de produtos      │
│ no template            │
└────────────────────────┘
```

### 3️⃣ ATUALIZAÇÃO (UPDATE)

```
┌──────────────────────────────┐
│ ListaProdutosComponent       │
│ Produto selecionado          │
└────────┬─────────────────────┘
         │
    Clica "Editar"
         │
         ▼
┌──────────────────────────────────────┐
│ Router: /produtos/editar/2           │
│ (ID do produto como parâmetro)       │
└────────┬─────────────────────────────┘
         │
         ▼
┌────────────────────────────┐
│ FormProdutoComponent       │
│ (modo: 'editar')           │
│                            │
│ Carrega ID da rota         │
│ Busca produto por ID       │
│ Preenche form com dados    │
└────────┬───────────────────┘
         │
    Usuario edita campos
         │
         ▼
┌──────────────────────────┐
│ Validações rodam         │
│ novamente                │
└────────┬─────────────────┘
         │
    Clica "Atualizar"
         │
         ▼
┌──────────────────────────────┐
│ produtoService.atualizar()   │
│ (id, dadosAtualizados)       │
│                              │
│ ① Encontra índice no array   │
│ ② Substitui dados antigos    │
│ ③ Emite novo valor           │
│ ④ Salva em localStorage      │
└────────┬─────────────────────┘
         │
         ▼
┌────────────────────────┐
│ Redireciona para /     │
│ (volta à listagem)     │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────────┐
│ Produto atualizado         │
│ visível na lista com       │
│ novos dados                │
└────────────────────────────┘
```

### 4️⃣ DELEÇÃO (DELETE)

```
┌──────────────────────────────┐
│ ListaProdutosComponent       │
│ Produto selecionado          │
└────────┬─────────────────────┘
         │
    Clica "Deletar"
         │
         ▼
┌───────────────────────────────┐
│ Confirmação via dialog()      │
│ "Tem certeza?"                │
└────────┬─────────────────────┘
         │
    Confirma ✓
         │
         ▼
┌────────────────────────────────┐
│ produtoService.deletar(id)     │
│                                │
│ ① Filtra array removendo ID    │
│ ② Emite novo valor             │
│ ③ Salva em localStorage        │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│ ListaProdutosComponent       │
│ carregarProdutos()           │
└────────┬─────────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Produto desaparece         │
│ da tela                    │
│ Arrays atualizado          │
└────────────────────────────┘
```

## Fluxo de Dados - Padrão Observable

```
┌────────────────────────────────────────────────────────────┐
│                    PRODUTO SERVICE                          │
│                                                              │
│  private produtosSubject = BehaviorSubject<Produto[]>      │
│  public produtos$ = produtosSubject.asObservable()         │
│                                                              │
│  ┌─────────────────┐  ┌─────────────────┐                 │
│  │ criar()         │  │ atualizar()     │                 │
│  │ deletar()       │  │                 │                 │
│  └────────┬────────┘  └────────┬────────┘                 │
│           │                    │                           │
│           └────────┬───────────┘                           │
│                    │                                        │
│           produtosSubject.next()                           │
│                    │                                        │
│                    ▼                                        │
│          salvarNoDados() (localStorage)                   │
│                    │                                        │
│                    ▼                                        │
│         produtos$ (observable emite novo valor)           │
│                    │                                        │
└────────────┬───────────────────────────────────────────────┘
             │
   ┌─────────┴──────────────┐
   │                        │
   ▼                        ▼
ListaProdutosComponent  FormProdutoComponent
subscribe()            (para carregar dados)
   │                        │
   ▼                        ▼
Atualiza this.produtos  Preenche form
Renderiza template      com dados
```

## Estados da Aplicação

```
┌─────────────────────────────────────────┐
│        ESTADO DA APLICAÇÃO              │
│                                         │
│  this.produtos: Produto[]              │
│  ├─► Armazenado em localStorage        │
│  ├─► Sincronizado via Observable       │
│  └─► Atualizado por cada operação      │
│                                         │
│  Fluxo: LocalStorage ◄──► BehaviorSubject ◄──► Components
└─────────────────────────────────────────┘
```

## Tratamento de Erros

```
┌──────────────────┐
│  Usuario tenta   │
│  operação        │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────┐
│  Validação no Formulário     │
│  (Reactive Forms)            │
│  ✗ Falha?                    │
└────────┬─────────────────────┘
         │
    ┌────┴────┐
    │          │
    ▼ ✓        ▼ ✗
  Prossegue  alert("Formulário inválido")
    │        Impede envio
    │
    ▼
┌─────────────────────────────┐
│ Tenta operação no service   │
│                             │
│ Se produto não encontrado:  │
│ • alert("Não encontrado")   │
│ • Router.navigate(['/'])    │
└─────────────────────────────┘
```

---

**Diagram criado para visualizar o fluxo completo da aplicação CRUD Angular!** 🎯

