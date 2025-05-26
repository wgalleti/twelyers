# Guia de Deploy para GitHub Pages

Este guia explica como fazer o deploy da aplicação "Teste das 12 Camadas da Personalidade" no GitHub Pages.

## Pré-requisitos

1. Conta no GitHub
2. Repositório criado no GitHub
3. Git configurado localmente
4. Node.js instalado

## Passos para Deploy

### 1. Configurar o Repositório

1. Crie um repositório no GitHub (ex: `twiers`)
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

### 3. Deploy Manual

```bash
# Instalar dependências
npm install

# Build do projeto
npm run build

# Deploy usando gh-pages
npm run deploy
```

### 4. Deploy Automático (GitHub Actions)

O projeto já inclui um workflow do GitHub Actions (`.github/workflows/deploy.yml`) que fará o deploy automaticamente quando você fizer push para a branch `main`.

Para ativar:

1. Faça push do código para o GitHub
2. Vá nas configurações do repositório
3. Na seção "Pages", selecione "GitHub Actions" como source
4. O deploy será feito automaticamente a cada push

### 5. Configurar GitHub Pages

1. Vá para as configurações do seu repositório no GitHub
2. Role até a seção "Pages"
3. Em "Source", selecione:
   - **Deploy from a branch** (se usando deploy manual)
   - **GitHub Actions** (se usando deploy automático)
4. Se usando branch, selecione `gh-pages` como branch
5. Clique em "Save"

### 6. Acessar a Aplicação

Após o deploy, sua aplicação estará disponível em:
```
https://seu-usuario.github.io/nome-do-repositorio/
```

## Comandos Úteis

```bash
# Desenvolvimento local
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Deploy manual
npm run deploy
```

## Solução de Problemas

### Erro 404 ao acessar a página

- Verifique se o `base` no `vite.config.js` está correto
- Certifique-se de que o GitHub Pages está configurado corretamente

### Erro de build

- Verifique se todas as dependências estão instaladas
- Execute `npm run build` localmente para identificar erros

### Erro de permissão no GitHub Actions

- Verifique se o repositório tem permissões para GitHub Actions
- Certifique-se de que o token `GITHUB_TOKEN` está disponível

## Atualizações

Para atualizar a aplicação:

1. Faça as alterações no código
2. Commit e push para o GitHub
3. O deploy será feito automaticamente (se usando GitHub Actions)
4. Ou execute `npm run deploy` (se usando deploy manual)

## Domínio Customizado (Opcional)

Para usar um domínio customizado:

1. Adicione um arquivo `CNAME` na pasta `public/` com seu domínio
2. Configure o DNS do seu domínio para apontar para o GitHub Pages
3. Configure o domínio customizado nas configurações do repositório 