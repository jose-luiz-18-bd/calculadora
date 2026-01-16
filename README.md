# Calculadora React

Uma calculadora moderna e responsiva desenvolvida com **React** e estilizada com **Styled Components**. O projeto foi criado como parte do curso de React.

## 📋 Descrição

Este projeto implementa uma calculadora funcional com interface intuitiva que permite realizar operações matemáticas básicas e avançadas. A aplicação foi desenvolvida utilizando componentes reutilizáveis do React e mantém um código bem organizado e estruturado.

## ✨ Funcionalidades

- ➕ **Adição** - Somar dois ou mais números
- ➖ **Subtração** - Subtrair números
- ✖️ **Multiplicação** - Multiplicar números
- ➗ **Divisão** - Dividir números
- 📊 **Percentual** - Calcular percentuais em relação ao primeiro número
- 🔄 **Limpar (C)** - Zerar completamente a calculadora
- 🗑️ **Limpar Último (CE)** - Zerar apenas o número atual
- ⌫ **Backspace** - Remover o último dígito digitado

## 🛠️ Tecnologias Utilizadas

- **React** (v19.2.3) - Biblioteca JavaScript para construção de interfaces
- **Styled Components** (v6.3.5) - Solução CSS-in-JS para estilização de componentes
- **React Scripts** (v5.0.1) - Ferramentas de build e desenvolvimento

## 📦 Estrutura do Projeto

```
calculadora/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── index.js
│   │   │   └── styles.js
│   │   └── Input/
│   │       ├── index.js
│   │       └── styles.js
│   ├── App.js
│   ├── global.js
│   ├── index.js
│   └── styles.js
├── package.json
└── README.md
```

### Componentes

#### **Input**
Componente responsável pela exibição do número ou resultado atual.
- Props: `value` - valor a ser exibido
- Campo desabilitado para visualização apenas

#### **Button**
Componente reutilizável para todos os botões da calculadora.
- Props: 
  - `label` - texto exibido no botão
  - `onClick` - função executada ao clicar

#### **App**
Componente principal que gerencia:
- Estado dos números (currentNumber, firstNumber)
- Operação selecionada
- Lógica de todas as operações matemáticas

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

```bash
# Clone ou acesse a pasta do projeto
cd calculadora

# Instale as dependências
npm install
```

### Iniciar a Aplicação

```bash
# Modo desenvolvimento
npm start
```

A aplicação abrirá automaticamente no navegador em [http://localhost:3000](http://localhost:3000).

### Compilar para Produção

```bash
npm run build
```

### Executar Testes

```bash
npm test
```

## 💡 Como Usar

1. **Digite um número** clicando nos botões numéricos (0-9)
2. **Selecione uma operação** (+, -, x, /)
3. **Digite o segundo número**
4. **Clique em (=)** para ver o resultado
5. **Use CE** para limpar o número atual
6. **Use C** para limpar tudo e recomeçar
7. **Use ⌫** para remover o último dígito

### Exemplos de Operações

- `5 + 3 = 8`
- `10 - 4 = 6`
- `7 x 8 = 56`
- `20 / 4 = 5`
- `100 - 50% = 50` (50% de 100 subtraído de 100)

## 🎨 Estilização

O projeto utiliza **Styled Components** para toda a estilização, permitindo:
- Componentes estilizados isolados
- Reutilização de estilos
- Temas e variáveis CSS dinâmicas
- Melhor performance com CSS gerado apenas para componentes utilizados

## 📝 Dependências do Projeto

```json
{
  "@testing-library/react": "^16.3.1",
  "@testing-library/jest-dom": "^6.9.1",
  "react": "^19.2.3",
  "react-dom": "^19.2.3",
  "styled-components": "^6.3.5"
}
```

## 🧪 Testes

O projeto está configurado com **Testing Library** para testes de componentes React. Para criar ou executar testes:

```bash
npm test
```

## 📄 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria uma compilação otimizada para produção |
| `npm test` | Executa os testes do projeto |
| `npm eject` | Expõe a configuração (operação irreversível) |

## 🔧 Suporte para Navegadores

- Chrome (última versão)
- Firefox (última versão)
- Safari (última versão)
- Navegadores com >0.2% de uso global

## 📚 Aprendizados

Este projeto é um ótimo exemplo para aprender:
- Componentes funcionais React
- Gerenciamento de estado com `useState`
- Props em React
- Styled Components para estilização
- Lógica de operações matemáticas em JavaScript

## 💻 Autor

Desenvolvido como projeto educacional do **Curso de React**.

## 📄 Licença

Este projeto é fornecido como material educacional.

---

**Aproveite a calculadora!** ✨
