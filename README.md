# React Counter

Introductory React exercise demonstrating useState through increment, decrement and reset controls. The interface also explains state updates.

Install dependencies with npm and consult package scripts for local startup. Future improvements include functional state updates and interaction tests.

## Previous documentation

# Contador React - Aplicação de Exemplo

Esta é uma aplicação React simples que demonstra o uso do hook `useState` para gerenciar estado em componentes funcionais.

## Funcionalidades

- **Contador**: Exibe o valor atual do contador
- **Botão Incrementar (+)** : Aumenta o valor em 1
- **Botão Decrementar (-)** : Diminui o valor em 1
- **Botão Resetar** : Volta o contador para zero
- **Interface Responsiva** : Funciona bem em dispositivos móveis e desktop

## Conceitos Demonstrados

### useState Hook
O `useState` é um hook do React que permite adicionar estado a componentes funcionais:

```javascript
const [count, setCount] = useState(0);
```

- `count`: variável que armazena o valor atual do estado
- `setCount`: função que permite atualizar o valor do estado
- `0`: valor inicial do estado

### Gerenciamento de Estado
Quando `setCount` é chamada, o React:
1. Atualiza o valor do estado
2. Re-renderiza o componente automaticamente
3. Exibe o novo valor na interface

## Como Executar

### Pré-requisitos
- Node.js instalado (versão 14 ou superior)
- npm ou yarn

### Instalação
1. Clone ou baixe este projeto
2. Abra o terminal na pasta do projeto
3. Execute o comando para instalar as dependências:

```bash
npm install
```

### Execução
Para iniciar a aplicação em modo de desenvolvimento:

```bash
npm start
```

A aplicação será aberta automaticamente no navegador em `http://localhost:3000`.

## Estrutura do Projeto

```
contador-react/
├── public/
│   └── index.html          # HTML principal
├── src/
│   ├── App.js             # Componente principal com o contador
│   ├── App.css            # Estilos do componente App
│   ├── index.js           # Ponto de entrada da aplicação
│   └── index.css          # Estilos globais
├── package.json           # Dependências e scripts
└── README.md              # Este arquivo
```

## Tecnologias Utilizadas

- **React 18**: Biblioteca para construção de interfaces
- **useState Hook**: Para gerenciamento de estado
- **CSS3**: Estilos modernos com gradientes e animações
- **Responsive Design**: Interface adaptável a diferentes dispositivos

## Aprendizados

Esta aplicação demonstra:
- Como usar o hook `useState` para gerenciar estado
- Como criar componentes funcionais no React
- Como implementar eventos de clique
- Como estruturar uma aplicação React simples
- Como aplicar estilos CSS modernos

## Próximos Passos

Para expandir esta aplicação, você pode:
- Adicionar validações (ex: não permitir números negativos)
- Implementar histórico de operações
- Adicionar animações mais complexas
- Criar múltiplos contadores
- Implementar persistência de dados no localStorage
