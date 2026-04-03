# 🚀 GUIA DE TESTE E DEPLOYMENT - CRUD PRODUTOS

## 🧪 Como Testar Localmente

### Pré-requisitos
```bash
# Node.js 18+
node --version

# Angular CLI
npm install -g @angular/cli

# Dependências do projeto
npm install
```

### 1. Iniciar o Servidor Angular

```bash
# Terminal 1: Angular dev server
npm start
# ou
ng serve

# Abrirá em http://localhost:4200
```

### 2. Testar LocalStorage (Sem Backend)

A aplicação funciona totalmente com localStorage:

1. Abra http://localhost:4200
2. Clique em "+ Novo Produto"
3. Preencha o formulário
4. Clique em "Criar Produto"
5. Volte para a lista - o produto aparecerá
6. Teste busca, ordenação, paginação
7. Recarregue a página - dados persistem (localStorage)

### 3. Testar com Backend Spring Boot

#### 3.1 Configurar CORS no Spring Boot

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
                    .allowCredentials(true)
                    .maxAge(3600);
            }
        };
    }
}
```

#### 3.2 Implementar Endpoints

```java
@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
    
    @Autowired
    private ProdutoService service;
    
    @GetMapping
    public Page<Produto> listar(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) String nome,
        @RequestParam(defaultValue = "nome") String sort,
        @RequestParam(defaultValue = "asc") String direction
    ) {
        // Implementar lógica de paginação e filtro
        return service.findAll(PageRequest.of(page, size));
    }
    
    @GetMapping("/{id}")
    public Produto obter(@PathVariable Long id) {
        return service.findById(id).orElseThrow();
    }
    
    @PostMapping
    public Produto criar(@RequestBody Produto p) {
        return service.save(p);
    }
    
    @PutMapping("/{id}")
    public Produto atualizar(@PathVariable Long id, @RequestBody Produto p) {
        p.setId(id);
        return service.save(p);
    }
    
    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        service.deleteById(id);
    }
}
```

#### 3.3 Iniciar Spring Boot

```bash
# Terminal 2: Spring Boot
mvn spring-boot:run
# Rodará em http://localhost:8080
```

#### 3.4 Testar Integração

1. Ambos servidores rodando
2. Abra http://localhost:4200
3. Abra DevTools (F12) → Network tab
4. Faça operações (criar, editar, deletar)
5. Verifique requisições GET/POST/PUT/DELETE em /api/produtos

---

## 🧬 Executar Testes Unitários

### Testes do Service

```bash
# Rodar todos os testes
ng test

# Rodar com cobertura
ng test --code-coverage

# Rodar um arquivo específico
ng test --include='**/produto.service.spec.ts'
```

### Arquivo de Testes
- `src/app/produtos/produto.service.spec.ts` - 12+ casos de teste

### Cobertura Esperada
- ✅ Métodos HTTP (GET, POST, PUT, DELETE)
- ✅ Tratamento de erros
- ✅ Fallback localStorage
- ✅ Paginação e filtros

---

## 🐛 Debugging

### 1. DevTools do Navegador

```
F12 → Console
- Ver logs de erro
- Testar APIs manualmente
- Ver requisições HTTP
```

### 2. Verificar Requisições HTTP

```
F12 → Network Tab
- Ver todas as requisições
- Verificar headers
- Ver responses
- Testar status codes
```

### 3. Verificar LocalStorage

```
F12 → Application → Local Storage
- Ver dados salvos
- Editar valores
- Limpar cache
```

### 4. Angular DevTools (Extensão Chrome)

```
Instalar: Angular DevTools
- Inspecionar componentes
- Ver state
- Debugar change detection
```

---

## 🔍 Casos de Teste Manual

### Teste 1: Criar Produto
```
1. Click "+ Novo Produto"
2. Preencha:
   - Nome: "Notebook Dell"
   - Descrição: "Notebook profissional com 16GB RAM"
   - Preço: 3500.00
   - Estoque: 5
   - Status: Ativo (check)
3. Click "Criar Produto"
4. Esperado: Mensagem verde + Redirect para lista
5. Verificar: Produto aparece na tabela
```

### Teste 2: Editar Produto
```
1. Na lista, click "Editar" em um produto
2. Altere:
   - Nome: Adicione " (2024)"
   - Preço: Aumente 10%
3. Click "Atualizar Produto"
4. Esperado: Mensagem verde + Redirect para lista
5. Verificar: Dados atualizados na tabela
```

### Teste 3: Deletar Produto
```
1. Na lista, click "Deletar"
2. Confirmação aparece
3. Click "OK" na confirmação
4. Esperado: Mensagem verde + Produto remove da tabela
5. Verificar: localStorage atualizado
```

### Teste 4: Busca por Nome
```
1. Digite "notebook" no campo de busca
2. Click "🔍 Buscar"
3. Esperado: Tabela filtra apenas "notebook"
4. Click "✕ Limpar"
5. Esperado: Mostra todos os produtos novamente
```

### Teste 5: Ordenação
```
1. Click no header "Nome"
2. Esperado: Produtos ordenados A-Z com ▲
3. Click novamente em "Nome"
4. Esperado: Produtos ordenados Z-A com ▼
5. Teste com "Preço" e "Estoque" também
```

### Teste 6: Paginação
```
1. Se > 10 produtos, aparece paginação
2. Click em "2" ou "Próximo"
3. Esperado: Carrega próxima página
4. Click em "Anterior" ou "1"
5. Esperado: Volta para primeira página
```

### Teste 7: Validação de Formulário
```
1. Vá para "Novo Produto"
2. Click "Criar Produto" SEM PREENCHER
3. Esperado: Mensagem de erro + Botão desabilitado
4. Preencha nome com "AB"
5. Esperado: Erro "Mínimo 3 caracteres"
6. Preencha preço com "-5"
7. Esperado: Erro "Preço deve ser maior que zero"
```

### Teste 8: Status Desabilitado
```
1. Vá para "Novo Produto"
2. Click "Criar" vazio
3. Botão deve estar DESABILITADO (cinza)
4. Preencha formulário
5. Botão habilita (verde)
```

### Teste 9: Responsividade
```
1. F12 → Toggle device toolbar
2. Escolha iPhone/Mobile
3. Verificar:
   - Tabela não quebra
   - Botões visíveis
   - Formulário adaptado
   - Paginação funciona
```

### Teste 10: Persistência LocalStorage
```
1. Crie um produto
2. F12 → Application → Local Storage
3. Verifique 'produtos' key
4. Recarregue página (Ctrl+R)
5. Esperado: Produto ainda está lá
6. Limpe localStorage manualmente
7. Recarregue - dados default aparecem
```

---

## 📦 Build para Produção

### 1. Compilar para Production

```bash
ng build --configuration production

# Gera pasta: dist/projeton1claude/
```

### 2. Tamanho do Build

```bash
# Ver tamanho dos arquivos
ls -lh dist/projeton1claude/

# Esperado: ~50-100KB (gzipped)
```

### 3. Deploy

#### Opção A: Servidor Apache/Nginx

```bash
# Copiar dist/ para web root
cp -r dist/projeton1claude/* /var/www/html/

# No nginx.conf:
location / {
    try_files $uri $uri/ /index.html;
}
```

#### Opção B: Docker

```dockerfile
# Dockerfile
FROM node:18 as build
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build -- --configuration production

FROM nginx:latest
COPY --from=build /app/dist/projeton1claude /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
docker build -t crud-produtos .
docker run -p 80:80 crud-produtos
```

#### Opção C: Heroku

```bash
# Criar app
heroku create crud-produtos

# Deploy
git push heroku main
```

---

## 📊 Checklist Pré-Produção

- [ ] Todos os testes passam (`ng test`)
- [ ] Build sem erros (`ng build`)
- [ ] Console sem warnings
- [ ] HttpClient com SSL/HTTPS
- [ ] CORS configurado corretamente
- [ ] Backend implementado e testado
- [ ] Variáveis de ambiente configuradas
- [ ] URLs apontam para production
- [ ] Dados sensíveis não no código
- [ ] Cache policy definida
- [ ] Error logging implementado
- [ ] Performance otimizada
- [ ] Documentação atualizada

---

## 🚨 Troubleshooting

### Problema: CORS error 400/401

```
Solução:
1. Verificar CORS no Spring Boot
2. Certificar headers corretos
3. Testar com curl:
   curl -H "Content-Type: application/json" \
        -H "Access-Control-Allow-Origin: *" \
        http://localhost:8080/api/produtos
```

### Problema: Dados não salvam

```
Solução:
1. F12 → Network → verificar status 200
2. Verificar localStorage: F12 → Application
3. Verificar console: F12 → Console (erros?)
4. Testar POST com Postman
```

### Problema: Componente não atualiza

```
Solução:
1. Verificar subscribe no ngOnInit
2. Verificar takeUntil() e destroy$
3. Forçar change detection: this.cdr.detectChanges()
4. Verificar observable está emitindo valor
```

### Problema: Form não valida

```
Solução:
1. Verificar FormBuilder setup
2. Verificar Validators aplicados
3. Testar: form.valid, form.get('campo').errors
4. F12 → Console → this.form.value
```

---

## 📚 Referências

- [Angular Docs](https://angular.io)
- [RxJS Operators](https://rxjs.dev/api)
- [HttpClient Guide](https://angular.io/guide/http)
- [Reactive Forms](https://angular.io/guide/reactive-forms)
- [Testing Guide](https://angular.io/guide/testing)

---

## ✅ Conclusão

**Aplicação pronta para:**
- ✅ Desenvolvimento local
- ✅ Testes unitários
- ✅ Integração com backend
- ✅ Deploy em produção

**Bora testar! 🚀**

