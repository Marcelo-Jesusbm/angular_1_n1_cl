# 📦 CRUD de Produtos - Frontend Angular

Sistema de gerenciamento de catálogo de produtos em Angular com **Standalone Components** e **Reactive Forms**.

## 🎯 Estrutura do Projeto

```
src/app/
├── produtos/                          # Módulo de Produtos
│   ├── lista-produtos/               # Componente: Listagem de produtos
│   │   ├── lista-produtos.component.ts
│   │   ├── lista-produtos.component.html
│   │   └── lista-produtos.component.css
│   ├── form-produto/                 # Componente: Formulário de criação/edição
│   │   ├── form-produto.component.ts
│   │   ├── form-produto.component.html
│   │   └── form-produto.component.css
│   └── produto.service.ts            # Serviço de Produtos
├── shared/                            # Módulo Compartilhado
│   └── models/
│       └── produto.model.ts          # Interfaces de Produtos
├── app.ts                            # Componente Raiz
├── app.routes.ts                     # Configuração de Rotas
└── app.css                           # Estilos Globais
```

## 🚀 Como Executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar servidor de desenvolvimento
```bash
npm start
```

A aplicação será aberta automaticamente em `http://localhost:4200`

### 3. Compilar para produção
```bash
npm run build
```

## 📋 Funcionalidades Implementadas

### ✅ Listagem de Produtos
- Grid responsivo de produtos
- Exibição de: nome, descrição, preço, estoque e status
- Seleção de produto para ações
- Botões para editar e deletar
- Indicador visual de produto ativo/inativo
- Mensagem quando não há produtos

### ✅ Criar Novo Produto
- Formulário com validação em tempo real
- Campos obrigatórios:
  - Nome (mínimo 3 caracteres)
  - Descrição (mínimo 10 caracteres)
  - Preço (maior que 0)
  - Estoque (não negativo)
  - Status (Ativo/Inativo)
- Mensagens de erro contextualizadas
- Botões Cancelar e Criar Produto

### ✅ Editar Produto
- Pré-carregamento dos dados do produto
- Mesmo formulário de criação reutilizado
- Validações identicamente aplicadas
- Feedback visual durante salvamento

### ✅ Deletar Produto
- Confirmação antes de deletar
- Remoção imediata da lista

### ✅ Persistência de Dados
- Dados salvos em **LocalStorage**
- Persistência entre sessões
- Dados de exemplo pré-carregados na primeira execução

## 🏗️ Arquitetura

### Serviço de Produtos (`produto.service.ts`)
- **CRUD completo**: Create, Read, Update, Delete
- **Observable Pattern**: Usa RxJS BehaviorSubject
- **Persistência**: LocalStorage com fallback em dados padrão
- **Métodos principais**:
  - `obterTodos()`: Retorna todos os produtos (Observable)
  - `obterPorId(id)`: Busca um produto específico
  - `criar(produto)`: Cria novo produto
  - `atualizar(id, produto)`: Atualiza produto existente
  - `deletar(id)`: Remove um produto

### Modelo de Dados (`produto.model.ts`)
```typescript
interface Produto {
  id?: number;
  nome: string;
  descricao: string;
  preco: number;
  estoque: number;
  ativo: boolean;
}
```

### Rotas
- `/` - Listagem de Produtos (ListaProdutosComponent)
- `/produtos/novo` - Criar Novo Produto (FormProdutoComponent)
- `/produtos/editar/:id` - Editar Produto (FormProdutoComponent)
- `**` - Redireciona para `/`

## 🎨 Design e UX

- **Cores profissionais**: Verde para ações positivas, vermelho para deletar, azul para editar
- **Feedback visual**: Hover effects, seleção destacada, status badges
- **Responsividade**: Grid que se adapta a diferentes tamanhos de tela
- **Validações**: Em tempo real com mensagens claras

## 💾 Dados de Exemplo

Na primeira execução, a aplicação carrega com 3 produtos de exemplo:

1. **Notebook** - R$ 3.500,00 (10 un.)
2. **Mouse sem fio** - R$ 45,90 (50 un.)
3. **Teclado Mecânico** - R$ 250,00 (25 un.)

## 🔧 Dependências Principais

- **@angular/core**: ^21.2.0
- **@angular/forms**: ^21.2.0 (Reactive Forms)
- **@angular/router**: ^21.2.0 (Roteamento)
- **rxjs**: ~7.8.0 (Observables)

## 📝 Próximas Melhorias (Sugestões)

- [ ] Integração com backend real via HTTP
- [ ] Paginação na listagem
- [ ] Filtros e busca por nome
- [ ] Ordenação de colunas
- [ ] Exportar dados em CSV/Excel
- [ ] Autenticação e controle de permissões
- [ ] Upload de imagens de produtos
- [ ] Categorização de produtos
- [ ] Histórico de alterações
- [ ] Notificações de sucesso/erro com Toastr

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto, consulte a documentação do Angular em: https://angular.dev

---

**Desenvolvido com ❤️ em Angular 21**

