# 🚀 Guia Rápido: HttpClient e Integração com API Spring Boot

## ✅ O Que Foi Configurado

### 1. **HttpClient habilitado** ✓
- Arquivo: `src/app/app.config.ts`
- Adicionado: `provideHttpClient(withInterceptorsFromDi())`

### 2. **Serviço de Produtos atualizado** ✓
- Arquivo: `src/app/produtos/produto.service.ts`
- Suporta: GET, POST, PUT, DELETE
- Fallback: localStorage quando API não responder

### 3. **Interceptadores criados** ✓
- `src/app/shared/interceptors/http-error.interceptor.ts` - Tratamento de erros
- `src/app/shared/interceptors/http-headers.interceptor.ts` - Headers e autenticação

### 4. **Environments configurados** ✓
- `src/environments/environment.ts` - Development
- `src/environments/environment.prod.ts` - Production

---

## 🔌 Conectar com Spring Boot em 3 passos

### Passo 1: Habilitar CORS no Spring Boot

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                    .allowedOrigins("http://localhost:4200")
                    .allowedMethods("GET", "POST", "PUT", "DELETE")
                    .allowCredentials(true);
            }
        };
    }
}
```

### Passo 2: Criar Controller no Spring Boot

```java
@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
    @GetMapping
    public List<Produto> listar() { ... }
    
    @GetMapping("/{id}")
    public Produto obter(@PathVariable Long id) { ... }
    
    @PostMapping
    public Produto criar(@RequestBody Produto p) { ... }
    
    @PutMapping("/{id}")
    public Produto atualizar(@PathVariable Long id, @RequestBody Produto p) { ... }
    
    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) { ... }
}
```

### Passo 3: Usar o serviço no componente

```typescript
// lista-produtos.component.ts
export class ListaProdutosComponent implements OnInit {
  produtos: Produto[] = [];

  constructor(private produtoService: ProdutoService) {}

  ngOnInit() {
    // Carrega da API (com fallback para localStorage)
    this.produtoService.obterTodos().subscribe(
      (produtos) => this.produtos = produtos,
      (erro) => console.error('Erro ao carregar produtos', erro)
    );
  }
}
```

---

## 📋 URLs dos Endpoints

| Operação | Método | URL |
|----------|--------|-----|
| Listar todos | GET | `http://localhost:8080/api/produtos` |
| Obter um | GET | `http://localhost:8080/api/produtos/{id}` |
| Criar | POST | `http://localhost:8080/api/produtos` |
| Atualizar | PUT | `http://localhost:8080/api/produtos/{id}` |
| Deletar | DELETE | `http://localhost:8080/api/produtos/{id}` |

---

## 🧪 Testar a Integração

### Via cURL (Terminal/PowerShell)

```bash
# Listar produtos
curl http://localhost:8080/api/produtos

# Criar produto
curl -X POST http://localhost:8080/api/produtos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Notebook",
    "descricao": "Notebook profissional",
    "preco": 3500,
    "estoque": 10,
    "ativo": true
  }'
```

### Via DevTools (Navegador)

1. Abra DevTools (F12)
2. Vá para aba **Network**
3. Realize operações na aplicação
4. Procure por requisições para `/api/produtos`

---

## 💾 Mudanças Realizadas

```
src/app/
├── app.config.ts                           ✏️ Adicionado provideHttpClient
├── produtos/
│   └── produto.service.ts                  ✏️ Adicionado HttpClient e endpoints
└── shared/
    ├── models/
    │   └── produto.model.ts                (sem mudanças)
    └── interceptors/                       ✨ Criado
        ├── http-error.interceptor.ts       ✨ Novo
        └── http-headers.interceptor.ts     ✨ Novo

src/environments/                           ✨ Criado
├── environment.ts                          ✨ Novo
└── environment.prod.ts                     ✨ Novo

HTTP_CONFIGURACAO.md                        ✨ Documentação detalhada
```

---

## 🔄 Fluxo: Como Funciona

```
Usuário clica em "Carregar"
        │
        ▼
ListaProdutosComponent.carregarProdutos()
        │
        ▼
ProdutoService.obterTodos()
        │
        ▼
HttpClient.get('/api/produtos')
        │
        ├─► API responde? ✓
        │   └─► Usa dados da API
        │
        └─► API não responde? ✗
            └─► Fallback para localStorage
                
        ▼
Observable emite dados
        │
        ▼
Componente renderiza
```

---

## ⚙️ Próximas Steps

1. **Implementar Endpoints Spring Boot** - Criar os controllers
2. **Configurar CORS** - Permitir requisições cross-origin
3. **Adicionar Autenticação** - JWT token nos headers
4. **Adicionar Validação** - Frontend + Backend
5. **Tratamento de Erros** - Mensagens amigáveis
6. **Loading State** - Indicador enquanto carrega
7. **Testes E2E** - Testar integração completa

---

## 🐛 Problemas Comuns

| Problema | Solução |
|----------|---------|
| CORS error | Configure CORS no Spring Boot |
| 404 Not Found | Verifique URL da API |
| Connection refused | Spring Boot não está rodando |
| Timeout | Aumente o timeout em environments |
| Dados em branco | Verifique localStorage ou API |

---

## 📚 Referências

- [Angular HttpClient](https://angular.io/guide/http)
- [RxJS Observables](https://rxjs.dev/)
- [Spring Boot CORS](https://spring.io/guides/gs/rest-service-cors/)
- [HTTP Methods](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Methods)

---

**Aplicação pronta para integração com backend Spring Boot! 🎯**

