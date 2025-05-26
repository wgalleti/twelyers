# Teste das 12 Camadas da Personalidade

Uma aplicação web moderna desenvolvida em Vue 3 para avaliar as 12 camadas da personalidade através de um questionário interativo com design mobile-first e animações fluidas.

## 🚀 Funcionalidades

- **Teste Interativo**: 36 perguntas divididas em 12 camadas da personalidade
- **Interface Moderna**: Design limpo e responsivo usando componentes inspirados no shadcn/ui
- **Mobile First**: Otimizado prioritariamente para dispositivos móveis
- **Animações Fluidas**: Transições suaves e efeitos visuais agradáveis
- **Fonte Poppins**: Tipografia moderna e legível
- **Modo Escuro/Claro**: Suporte completo a temas com persistência
- **Gerenciamento de Estado**: Pinia com persistência automática
- **Progresso Salvo**: Capacidade de pausar e retomar o teste
- **Dashboard de Resultados**: Visualização completa dos resultados com gráficos animados
- **Exportação Avançada**: PDF de alta qualidade mantendo formatação visual
- **Nova Avaliação**: Opção de reiniciar em qualquer momento
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile

## 🛠️ Tecnologias Utilizadas

- **Vue 3** - Framework JavaScript reativo
- **Vite** - Build tool rápido e moderno
- **Pinia** - Gerenciamento de estado moderno
- **Pinia Plugin Persistedstate** - Persistência automática do estado
- **Tailwind CSS** - Framework CSS utilitário
- **Vue Router** - Roteamento SPA
- **Lucide Vue** - Ícones modernos
- **jsPDF** - Geração de PDFs
- **html2canvas** - Captura de tela para PDF de alta qualidade
- **Google Fonts (Poppins)** - Tipografia moderna

## ✨ Novas Funcionalidades

### 🎨 Design Mobile-First
- Interface otimizada para celulares e tablets
- Navegação intuitiva com gestos touch
- Botões e elementos dimensionados para toque
- Layout responsivo que se adapta a qualquer tela

### 🌟 Animações e Transições
- Fade in/out suaves entre páginas
- Animações de slide para navegação entre perguntas
- Efeitos de hover e focus nos botões
- Barras de progresso animadas
- Transições de escala e bounce

### 💾 Gerenciamento de Estado Avançado
- Pinia para estado global da aplicação
- Persistência automática no localStorage
- Sincronização em tempo real entre componentes
- Estado reativo e performático

### 📱 Experiência Mobile Otimizada
- Header compacto com informações essenciais
- Botão "Nova Avaliação" sempre acessível
- Indicadores visuais de progresso
- Navegação simplificada para mobile

### 📄 Exportação PDF Melhorada
- Captura visual completa da página de resultados
- Qualidade de imagem em alta resolução
- Múltiplas páginas quando necessário
- Formatação preservada do design original

## 📋 As 12 Camadas da Personalidade

1. **Controle do Corpo Físico** - Compreensão das necessidades básicas do corpo
2. **Imitação e Criação Própria** - Tendência de imitar vs. criar identidade própria
3. **Cognição e Percepção do Mundo** - Busca por compreender o funcionamento do mundo
4. **História Afetiva e Busca por Aceitação** - Necessidade de aprovação externa
5. **Aprovação de Si Mesmo e Protagonismo** - Autoconfiança e protagonismo
6. **Vocação, Aptidão e Busca por Ganhos Pessoais** - Foco em sucesso e reconhecimento
7. **Serviço e Contribuição Social** - Necessidade de contribuir para a sociedade
8. **Análise Individual e Reflexões sobre Mortalidade** - Reflexões existenciais
9. **Vida Intelectual e Busca pela Verdade** - Busca constante pela verdade
10. **Mestre de Luz e Busca pela Verdade Pura** - Conexão com verdades superiores
11. **Legado e Transformação Histórica** - Desejo de deixar um legado
12. **Conexão Plena com Deus** - Busca pela conexão espiritual plena

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- yarn ou npm

### Instalação
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/twiers.git

# Entre no diretório
cd twiers

# Instale as dependências
yarn install

# Execute em modo de desenvolvimento
yarn dev

# Build para produção
yarn build

# Preview da build de produção
yarn preview
```

### Deploy no GitHub Pages
```bash
# Build e deploy automático
yarn deploy
```

## 📱 Como Usar

1. **Início**: Leia as instruções e clique em "Iniciar Teste"
2. **Teste**: Responda as 36 perguntas usando a escala de 1-5
3. **Navegação**: Use os botões "Voltar" e "Próxima" para navegar
4. **Nova Avaliação**: Clique no botão no header para reiniciar a qualquer momento
5. **Resultados**: Visualize seu dashboard com a camada dominante e pontuações
6. **Exportação**: Copie os resultados ou exporte em PDF de alta qualidade

## 🎨 Design System

O projeto utiliza um design system inspirado no shadcn/ui com:
- **Fonte Poppins**: Tipografia moderna e legível
- **Componentes reutilizáveis**: Button, Card, Progress, etc.
- **Sistema de cores consistente**: Suporte a modo claro/escuro
- **Animações fluidas**: Transições suaves e naturais
- **Espaçamentos harmoniosos**: Grid system responsivo
- **Mobile-first**: Prioridade para dispositivos móveis

## 📊 Funcionalidades do Teste

- **Persistência Automática**: Progresso salvo automaticamente
- **Navegação Livre**: Volte e avance entre perguntas
- **Indicadores Visuais**: Progresso e camada atual sempre visíveis
- **Tempo de Teste**: Cronômetro automático do tempo gasto
- **Validação**: Não permite avançar sem responder
- **Feedback Visual**: Animações confirmam ações do usuário

## 📊 Dashboard de Resultados

- **Camada Dominante**: Destaque especial com dicas de superação
- **Top 3 Camadas**: Ranking das três principais camadas
- **Gráfico de Barras**: Visualização de todas as pontuações
- **Cores Inteligentes**: Sistema de cores baseado na pontuação
- **Informações Contextuais**: Tempo de teste e data
- **Exportação Avançada**: PDF com qualidade visual preservada

## 🔧 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/              # Componentes base do design system
│   │   ├── Button.vue
│   │   ├── Card.vue
│   │   ├── Progress.vue
│   │   └── Transition.vue
│   └── ThemeToggle.vue
├── stores/
│   └── test.js          # Store Pinia com persistência
├── data/
│   └── questions.js     # Dados das perguntas e camadas
├── router/
│   └── index.js         # Configuração das rotas
├── utils/
│   └── cn.js            # Utilitário para classes CSS
├── views/
│   ├── Home.vue         # Página inicial
│   ├── Test.vue         # Interface do teste
│   └── Results.vue      # Dashboard de resultados
├── App.vue              # Componente principal
├── main.js              # Ponto de entrada
└── style.css            # Estilos globais
```

## 🌐 Deploy

O projeto está configurado para deploy automático no GitHub Pages:

1. **Configuração Automática**: GitHub Actions configurado
2. **Deploy Manual**: `yarn deploy` para deploy imediato
3. **Base Path**: Configurado automaticamente para GitHub Pages
4. **Otimizações**: Build otimizado para produção

## 📱 Otimizações Mobile

- **Touch Targets**: Botões com tamanho mínimo de 44px
- **Viewport**: Meta tag otimizada para mobile
- **Performance**: Lazy loading e code splitting
- **Gestos**: Suporte a gestos de navegação
- **Orientação**: Funciona em portrait e landscape

## 🎯 Melhorias Implementadas

### Performance
- **Lazy Loading**: Componentes carregados sob demanda
- **State Management**: Pinia para estado eficiente
- **Animações Otimizadas**: CSS transforms para melhor performance

### UX/UI
- **Feedback Visual**: Animações confirmam ações
- **Estados de Loading**: Indicadores durante exportação
- **Navegação Intuitiva**: Breadcrumbs e indicadores de progresso
- **Acessibilidade**: Contraste e tamanhos adequados

### Funcionalidades
- **Persistência Robusta**: Estado salvo automaticamente
- **Exportação Avançada**: PDF com qualidade visual
- **Validações**: Prevenção de erros do usuário
- **Responsividade**: Adaptação a qualquer dispositivo

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests
- Melhorar a documentação
- Otimizar performance
- Adicionar testes

## 📞 Contato

Para dúvidas ou sugestões, entre em contato através das issues do GitHub. 