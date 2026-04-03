# 🧪 Guia de Testes - CRUD de Produtos

## ✅ Checklist de Testes Funcionais

### 1. Listagem de Produtos (Home Page)

#### Teste 1.1: Carregamento inicial
- [ ] Ao abrir `/`, deve exibir a lista de produtos
- [ ] Devem aparecer 3 produtos de exemplo (Notebook, Mouse, Teclado)
- [ ] Cada produto mostra: nome, descrição, preço, estoque, status
- [ ] Cards devem estar bem formatados com cores distintas

#### Teste 1.2: Seleção de Produto
- [ ] Clicar em um produto deve destacá-lo (fundo verde)
- [ ] Clicar novamente deve desselecionar
- [ ] Ao selecionar, devem aparecer botões "Editar" e "Deletar"
- [ ] Apenas um produto pode estar selecionado por vez

#### Teste 1.3: Status Visual
- [ ] Produtos ativos devem mostrar badge "Ativo" (verde)
- [ ] Produtos inativos devem mostrar badge "Inativo" (vermelho)
- [ ] Status é editável e reflete corretamente

#### Teste 1.4: Mensagem de Vazio
- [ ] Se todos os produtos forem deletados, deve mostrar mensagem "Nenhum produto cadastrado"
- [ ] A mensagem deve ter link "Clique aqui para criar um"
- [ ] Clicar no link deve levar para `/produtos/novo`

#### Teste 1.5: Botão Novo Produto
- [ ] Botão "+ Novo Produto" deve estar sempre visível no header
- [ ] Clicar deve navegar para `/produtos/novo`

---

### 2. Criar Novo Produto

#### Teste 2.1: Acessar formulário
- [ ] Clicar em "+ Novo Produto" deve ir para `/produtos/novo`
- [ ] Título deve ser "Novo Produto"
- [ ] Botão deve dizer "Criar Produto"
- [ ] Todos os campos devem estar vazios

#### Teste 2.2: Validações em Tempo Real

**Campo Nome:**
- [ ] Campo vazio: sem erro inicialmente
- [ ] Ao focar e sair (blur): mostra "Nome é obrigatório"
- [ ] Com 1-2 caracteres: mostra "Nome deve ter no mínimo 3 caracteres"
- [ ] Com 3+ caracteres: sem erro

**Campo Descrição:**
- [ ] Campo vazio: sem erro inicialmente
- [ ] Ao focar e sair: mostra "Descrição é obrigatória"
- [ ] Com 1-9 caracteres: mostra "Descrição deve ter no mínimo 10 caracteres"
- [ ] Com 10+ caracteres: sem erro

**Campo Preço:**
- [ ] Campo vazio ou 0: mostra "Preço deve ser maior que zero"
- [ ] Valor negativo: mostra "Preço deve ser maior que zero"
- [ ] Valor positivo: sem erro
- [ ] Aceita decimais (ex: 99.99)

**Campo Estoque:**
- [ ] Campo vazio ou negativo: mostra "Estoque não pode ser negativo"
- [ ] Zero ou positivo: sem erro
- [ ] Apenas números inteiros

**Checkbox Ativo:**
- [ ] Checkbox funciona corretamente
- [ ] Começa marcado (true) por padrão
- [ ] Pode ser desmarcado

#### Teste 2.3: Preenchimento Correto
- [ ] Preencher todos os campos corretamente
- [ ] Botão "Criar Produto" não deve estar desabilitado
- [ ] Clicar em "Criar Produto" deve:
  - Mostrar estado de salvamento ("Salvando...")
  - Desabilitar o botão durante salvamento
  - Redirecionar para `/` após sucesso

#### Teste 2.4: Dados Persistem
- [ ] Novo produto deve aparecer na lista
- [ ] Dados devem estar em localStorage
- [ ] Recarregar a página (F5): produto deve continuar lá
- [ ] Fechar e reabrir o browser: produto persiste

#### Teste 2.5: Cancelamento
- [ ] Clicar "Cancelar" deve voltar para `/` sem salvar
- [ ] Dados não devem ser salvos

#### Teste 2.6: Validações Impedindo Envio
- [ ] Com formulário inválido, botão "Criar Produto" deve estar desabilitado
- [ ] Clicar não faz nada
- [ ] Ao corrigir, botão volta a estar habilitado

---

### 3. Editar Produto

#### Teste 3.1: Acessar Formulário de Edição
- [ ] Selecionar um produto
- [ ] Clicar "Editar"
- [ ] Deve navegar para `/produtos/editar/1` (ou o ID correto)
- [ ] Título deve ser "Editar Produto"
- [ ] Botão deve dizer "Atualizar Produto"

#### Teste 3.2: Pré-carregamento de Dados
- [ ] Todos os campos devem estar preenchidos com dados do produto
- [ ] Checkbox "Ativo" reflete o status correto

#### Teste 3.3: Edição de Dados
- [ ] Modificar nome, descrição, preço, estoque
- [ ] Validações funcionam igual ao formulário de criação
- [ ] Modificar status (marcar/desmarcar Ativo)

#### Teste 3.4: Salvamento de Alterações
- [ ] Clicar "Atualizar Produto"
- [ ] Mostrar estado de salvamento
- [ ] Redirecionar para `/` após sucesso
- [ ] Dados atualizados devem aparecer na lista

#### Teste 3.5: Confirmação de Alterações
- [ ] Editar Notebook de R$3500 para R$3000
- [ ] Salvar
- [ ] Na lista, Notebook deve mostrar R$ 3.000,00
- [ ] Recarregar página: dados persistem

#### Teste 3.6: Produto Inválido
- [ ] Tentar acessar `/produtos/editar/9999` (ID não existe)
- [ ] Deve mostrar alert "Produto não encontrado"
- [ ] Deve redirecionar para `/`

#### Teste 3.7: Cancelar Edição
- [ ] Na tela de edição, clicar "Cancelar"
- [ ] Deve voltar para `/` sem salvar alterações
- [ ] Dados originais devem permanecer

---

### 4. Deletar Produto

#### Teste 4.1: Deletar com Confirmação
- [ ] Selecionar um produto
- [ ] Clicar "Deletar"
- [ ] Deve mostrar dialog de confirmação: "Tem certeza que deseja deletar este produto?"
- [ ] Clicar "OK": produto é deletado
- [ ] Clicar "Cancelar": volta sem deletar

#### Teste 4.2: Remoção da Lista
- [ ] Após deletar, produto desaparece da lista
- [ ] Array é atualizado corretamente
- [ ] Contagem de produtos diminui

#### Teste 4.3: Persistência de Deleção
- [ ] Deletar um produto
- [ ] Recarregar página: produto continua ausente
- [ ] localStorage foi atualizado

#### Teste 4.4: Deletar Todos
- [ ] Deletar todos os 3 produtos de exemplo
- [ ] Lista fica vazia
- [ ] Mostra "Nenhum produto cadastrado"

---

### 5. Navegação e Rotas

#### Teste 5.1: Rotas Funcionando
- [ ] `/` → Listagem (✓)
- [ ] `/produtos/novo` → Formulário de criação (✓)
- [ ] `/produtos/editar/1` → Formulário de edição (✓)
- [ ] `/rota-invalida` → Redireciona para `/` (✓)

#### Teste 5.2: Navegação entre Telas
- [ ] De listagem → novo → listagem (ciclo completo)
- [ ] De listagem → editar → listagem (ciclo completo)

#### Teste 5.3: Botões de Navegação
- [ ] Links em cards levam para edição correta
- [ ] Botões de cancelamento funcionam
- [ ] Após criar/editar, redireciona automaticamente

---

### 6. Responsividade

#### Teste 6.1: Desktop (1920x1080)
- [ ] Grid mostra múltiplas colunas
- [ ] Todos elementos visíveis
- [ ] Layout bem distribuído

#### Teste 6.2: Tablet (768x1024)
- [ ] Grid se adapta para 2 colunas
- [ ] Textos legíveis
- [ ] Botões acessíveis

#### Teste 6.3: Mobile (375x667)
- [ ] Grid mostra 1 coluna
- [ ] Formulário adaptado
- [ ] Tudo scrollável
- [ ] Botões com bom espaçamento

---

### 7. Persistência de Dados

#### Teste 7.1: localStorage
- [ ] Abrir DevTools → Application → localStorage
- [ ] Deve existir chave "produtos"
- [ ] Valor é JSON válido com array de produtos

#### Teste 7.2: Carregamento em Nova Aba
- [ ] Criar novo produto
- [ ] Abrir nova aba do browser: http://localhost:4200
- [ ] Novo produto deve estar lá

#### Teste 7.3: Limpar localStorage
- [ ] DevTools → Application → localStorage → Delete "produtos"
- [ ] Recarregar página
- [ ] Dados de exemplo devem reaparecer

---

### 8. Testes de Performance

#### Teste 8.1: Criação de Múltiplos Produtos
- [ ] Criar 50 produtos rapidamente
- [ ] Lista deve manter performance
- [ ] Sem lag ou travamentos

#### Teste 8.2: Rolagem
- [ ] Com 50+ produtos, rolar deve ser suave
- [ ] Sem jank visível

---

### 9. Testes de Acessibilidade

#### Teste 9.1: Teclado
- [ ] Navegar com Tab através de formulários
- [ ] Enter para submeter
- [ ] Esc para cancelar (considerar adicionar)

#### Teste 9.2: Cores
- [ ] Cores ativas/inativas com suficiente contraste
- [ ] Sem dependência apenas de cor

#### Teste 9.3: Labels
- [ ] Todos inputs têm labels associados
- [ ] Screen readers conseguem ler

---

### 10. Testes de Erros Comuns

#### Teste 10.1: Espaços em Branco
- [ ] Tentar criar com nome = "   " (apenas espaços)
- [ ] Deve considerar como vazio/inválido

#### Teste 10.2: Caracteres Especiais
- [ ] Nome com: "Produto #1 & Cia. (NEW)"
- [ ] Deve aceitar e salvar corretamente

#### Teste 10.3: Números Grandes
- [ ] Preço: 999999.99
- [ ] Estoque: 999999
- [ ] Deve funcionar

#### Teste 10.4: Descrição Longa
- [ ] Descrição com 1000+ caracteres
- [ ] Deve armazenar e exibir corretamente

---

## 🚀 Executar Testes

```bash
# Terminal 1: Iniciar a aplicação
npm start

# Terminal 2: Abrir Chrome com DevTools
# Pressionar F12 para abrir Developer Tools

# Executar testes de cada seção acima
```

## 📊 Registro de Testes

| # | Teste | Esperado | Resultado | Notas |
|---|-------|----------|-----------|-------|
| 1.1 | Carregamento inicial | Mostra 3 produtos | ✅ | - |
| 1.2 | Seleção produto | Destaca e mostra botões | ⏳ | Testar |
| 2.1 | Acessar formulário novo | Carrega formulário vazio | ⏳ | Testar |
| ... | ... | ... | ... | ... |

---

## 🐛 Bug Report Template

Se encontrar um bug, use este template:

```
### Descrição do Bug
[Descrição clara do que está acontecendo]

### Passos para Reproduzir
1. [Primeiro passo]
2. [Segundo passo]
3. [Resultado inesperado]

### Comportamento Esperado
[O que deveria acontecer]

### Screenshots/Videos
[Se aplicável]

### Ambiente
- Browser: [Chrome/Firefox/Safari]
- Versão: [x.xx]
- OS: [Windows/Mac/Linux]
- Tamanho da Tela: [1920x1080]

### Adicional
[Qualquer informação relevante]
```

---

✅ **Testes prontos! Execute-os e documente os resultados.**

