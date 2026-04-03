# 🌐 Configuração HTTP e Integração com API Spring Boot

## 📋 Status Atual

✅ **HttpClient configurado com sucesso!**

A aplicação Angular está pronta para consumir APIs HTTP (como Spring Boot).

## 🔧 Configurações Realizadas

### 1. **app.config.ts** - Provedor de HttpClient

```typescript
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...outros providers...
    provideHttpClient(
      withInterceptorsFromDi()
    )
  ]
};
```

**O que foi adicionado:**
- `provideHttpClient()` - Habilita o módulo HttpClient
- `withInterceptorsFromDi()` - Permite usar interceptadores via Dependency Injection

---

## 📡 Serviço de Produtos Atualizado

O `produto.service.ts` foi atualizado para:

### Suporte a API HTTP
```typescript
// Requisições HTTP com fallback para localStorage
obterTodos(): Observable<Produto[]>  // GET /api/produtos
obterPorIdFromApi(id): Observable<Produto>  // GET /api/produtos/{id}
criar(produto): Observable<Produto>  // POST /api/produtos
atualizar(id, produto): Observable<Produto>  // PUT /api/produtos/{id}
deletar(id): Observable<void>  // DELETE /api/produtos/{id}
```

### Configuração da URL da API
```typescript
private apiUrl = '/api/produtos';

// Ou configure dinamicamente:
this.produtoService.setApiUrl('http://localhost:8080/api/produtos');
```

### Pattern: Fallback Automático
- **Tenta API primeiro**: `http://localhost:8080/api/produtos`
- **Fallback para localStorage**: Se a API não responder
- **Garante funcionamento**: Com ou sem backend

---

## 🚀 Como Usar com Spring Boot

### Passo 1: Configurar CORS no Spring Boot

No seu backend Spring Boot, adicione a configuração de CORS:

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
                    .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                    .allowedHeaders("*")
                    .allowCredentials(true)
                    .maxAge(3600);
            }
        };
    }
}
```

Ou use a anotação `@CrossOrigin`:

```java
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
    // endpoints...
}
```

### Passo 2: Criar os Endpoints no Spring Boot

```java
@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
    
    @GetMapping
    public List<Produto> listar() {
        return produtoService.obterTodos();
    }
    
    @GetMapping("/{id}")
    public Produto obterPorId(@PathVariable Long id) {
        return produtoService.obterPorId(id);
    }
    
    @PostMapping
    public Produto criar(@RequestBody Produto produto) {
        return produtoService.criar(produto);
    }
    
    @PutMapping("/{id}")
    public Produto atualizar(@PathVariable Long id, @RequestBody Produto produto) {
        return produtoService.atualizar(id, produto);
    }
    
    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        produtoService.deletar(id);
    }
}
```

### Passo 3: Configurar a URL no Angular

**Opção A: Via environment (Recomendado)**

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};

// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.seudominio.com/api'
};
```

Depois no serviço:

```typescript
import { environment } from '../../../environments/environment';

export class ProdutoService {
  private apiUrl = `${environment.apiUrl}/produtos`;
  // ...
}
```

**Opção B: Dinâmica via setApiUrl()**

```typescript
constructor(private produtoService: ProdutoService) {
  this.produtoService.setApiUrl('http://localhost:8080/api/produtos');
}
```

---

## 🛡️ Interceptadores HTTP

### Interceptador de Erros Criado

Arquivo: `src/app/shared/interceptors/http-error.interceptor.ts`

**Responsabilidades:**
- Log centralizado de erros
- Tratamento de erros por status HTTP
- Suporte a futuras features (retry, refresh token, etc.)

### Como Usar o Interceptador

Atualize `app.config.ts`:

```typescript
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { HttpErrorInterceptor } from './shared/interceptors/http-error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true }
  ]
};
```

---

## 📊 Fluxo de Requisições

```
Componente (lista-produtos, form-produto)
    │
    ▼
ProdutoService (com HttpClient)
    │
    ├─► Tenta API REST (Spring Boot)
    │   │
    │   ├─► Sucesso? ✓ Usa dados da API
    │   │
    │   └─► Erro? ✗ Fallback para localStorage
    │
    └─► LocalStorage (fallback)
        │
        └─► Retorna Observable<Produto[]>
            │
            ▼
        Componente atualizado
```

---

## 🔍 Testando a Integração

### 1. Verificar Console do Navegador

```javascript
// Simular requisição (no console do navegador)
fetch('http://localhost:8080/api/produtos')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

### 2. Usar Ferramentas de Teste

- **Postman**: Para testar endpoints do Spring Boot
- **VS Code REST Client**: Extensão para testar requisições
- **Angular DevTools**: Debugar observables e requisições HTTP

### 3. Verificar Network Tab

1. Abra DevTools (F12)
2. Vá para aba **Network**
3. Realize operações (listar, criar, editar, deletar)
4. Procure por requisições para `/api/produtos`

---

## ⚙️ Próximas Melhorias Recomendadas

- [ ] Interceptador de autenticação com JWT
- [ ] Retry automático em requisições falhadas
- [ ] Cache de requisições (HTTP caching)
- [ ] Loading state com interceptador
- [ ] Tratamento de timeout
- [ ] Interceptador para adicionar headers comuns
- [ ] Error handling visual (Toastr/Snackbar)
- [ ] Type safety melhorada com generics

---

## 📝 Checklist de Implementação

- [x] HttpClient configurado em `app.config.ts`
- [x] Serviço de Produtos com suporte HTTP
- [x] Fallback para localStorage
- [x] Interceptador de erros criado
- [x] Documentação de integração
- [ ] Endpoints Spring Boot implementados
- [ ] CORS configurado no backend
- [ ] Environment configurado
- [ ] Testes de integração

---

## 🆘 Troubleshooting

### Erro: "CORS error"
**Solução**: Configure CORS no Spring Boot (veja Passo 1 acima)

### Erro: "ERR_CONNECTION_REFUSED"
**Solução**: Verifique se Spring Boot está rodando em `http://localhost:8080`

### Erro: "404 Not Found"
**Solução**: Verifique se a URL da API está correta (ex: `/api/produtos` vs `/api/product`)

### Dados não atualizam
**Solução**: Verifique se o serviço está sendo injected corretamente e os observables estão sendo subscribed

---

**Aplicação Angular pronta para consumir API Spring Boot! 🚀**

