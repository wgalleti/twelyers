# Guia de Deploy para GitHub Pages

Este guia explica como fazer o deploy da aplicação "Teste das 12 Camadas da Personalidade" no GitHub Pages.

## Pré-requisitos

1. Conta no GitHub
2. Repositório criado no GitHub
3. Git configurado localmente
4. Node.js e Yarn instalados

## Passos para Deploy

### 1. Configurar o Repositório

1. Crie um repositório no GitHub (ex: `twelyers`)
2. Clone o repositório localmente
3. Copie todos os arquivos do projeto para o repositório

### 2. Configurar o Vite

No arquivo `vite.config.js`, certifique-se de que o `base` está configurado corretamente:

```javascript
export default defineConfig({
  plugins: [vue()],
  base: '/nome-do-seu-repositorio/', // Substitua pelo nome do seu repositório
  // ... resto da configuração
})
```

### 3. Configurar GitHub Pages

**IMPORTANTE**: Antes de fazer o primeiro push, configure o GitHub Pages:

1. Vá para as configurações do seu repositório no GitHub
2. Role até a seção "Pages"
3. Em "Source", selecione **"GitHub Actions"**
4. Salve as configurações

### 4. Deploy Automático (GitHub Actions)

O projeto inclui um workflow do GitHub Actions (`.github/workflows/deploy.yml`) que fará o deploy automaticamente quando você fizer push para a branch `main`.

Para ativar:

1. Faça push do código para o GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```
2. O deploy será feito automaticamente a cada push
3. Verifique o progresso na aba "Actions" do seu repositório

### 5. Deploy Manual (Alternativo)

Se preferir fazer deploy manual:

```bash
# Instalar dependências
yarn install

# Build do projeto
yarn build

# Deploy usando gh-pages
yarn deploy
```

### 6. Acessar a Aplicação

Após o deploy, sua aplicação estará disponível em:
```
https://seu-usuario.github.io/nome-do-repositorio/
```

## Comandos Úteis

```bash
# Desenvolvimento local
yarn dev

# Build para produção
yarn build

# Preview da build
yarn preview

# Deploy manual
yarn deploy
```

## Solução de Problemas

### Erro 404 ao acessar a página

- Verifique se o `base` no `vite.config.js` está correto
- Certifique-se de que o GitHub Pages está configurado para usar "GitHub Actions"

### Erro de build no GitHub Actions

- Verifique se todas as dependências estão no `package.json`
- Execute `yarn build` localmente para identificar erros

### Erro de permissão no GitHub Actions

- Certifique-se de que o GitHub Pages está configurado para usar "GitHub Actions"
- Verifique se o repositório tem permissões para GitHub Actions habilitadas

### Erro "Permission denied" no deploy

- Vá em Settings > Pages e selecione "GitHub Actions" como source
- Certifique-se de que as Actions estão habilitadas em Settings > Actions

### Erro de dynamic imports (404 em chunks)

- O projeto foi configurado para resolver problemas de dynamic imports
- Todos os chunks agora são gerados na pasta `assets/`

## Atualizações

Para atualizar a aplicação:

1. Faça as alterações no código
2. Commit e push para o GitHub:
   ```bash
   git add .
   git commit -m "Sua mensagem de commit"
   git push origin main
   ```
3. O deploy será feito automaticamente

## Domínio Customizado (Opcional)

Para usar um domínio customizado:

1. Adicione um arquivo `CNAME` na pasta `public/` com seu domínio
2. Configure o DNS do seu domínio para apontar para o GitHub Pages
3. Configure o domínio customizado nas configurações do repositório

## Verificação do Deploy

1. Vá para a aba "Actions" no seu repositório
2. Verifique se o workflow "Deploy to GitHub Pages" está executando
3. Se houver erros, clique no workflow para ver os detalhes
4. Após sucesso, acesse sua aplicação no link do GitHub Pages 