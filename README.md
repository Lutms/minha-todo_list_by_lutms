# Projeto
Desenvolvido por Lucas Tenorio para a disciplina de Programação para Web da UNICAP 26/04/2026 

# Introdução ao React
Meu primeiro contato com React para a cadeira de prog para web2. A aplicação consiste em uma lista de tarefas feita com React, utilizando componentes, props, useState e manipulação de arrays.

# Explicação
Dado minhas pesquisas posso resumir meu entendimento de que o e hook useState como uma função hook (Gemini Google: "Hook é uma função especial do React que permite a componentes funcionais "conectar" funcionalidades de estado e ciclo de vida, sem a necessidade de escrever componentes de classe"). Essa função avisa o React que algo mudou como por exemplo um "setvariavel" e que ele precisa renderizar (atualizar) a tela.
 O React faz a criação de sites virar um processo em partes menores, onde a interface deixa de ser algo fixo e passa a ser formada por várias peças chamadas componentes. Esses componentes funcionam como blocos independentes que já têm sua aparência e função, permitindo montar a página juntando essas partes de forma organizada. A principal vantagem disso é que dá para colocar lógica dentro do visual usando as chaves no JSX, que permitem usar JavaScript ali mesmo. Assim, o conteúdo pode mudar automaticamente conforme os dados mudam, algo que no HTML comum seria bem mais difícil e trabalhoso de fazer.

# Componentes

Componentes são partes reutilizáveis da interface, no React, eles são funções JavaScript que retornam JSX.
Obs: Os nomes de componentes devem começar com letra maiúscula.

# Props 
São dados passados de um componente pai para um componente filho, permitindo separar melhor a interface em partes menores e mais organizadas.

# Como executar
bash
 npm install
 npm run dev


# O que foi feito no código

## App.jsx

O arquivo `App.jsx` é o componente principal da aplicação.  
Nele foi utilizado o hook `useState` para controlar dois estados:

- `tarefas`: armazena a lista de tarefas;
- `input`: armazena o texto digitado pelo usuário no campo.

Também foram criadas duas funções principais:

- `adicionarTarefa()`: adiciona uma nova tarefa ao array;
- `removerTarefa()`: remove uma tarefa da lista.

Além disso, o componente `App` envia dados e funções para os componentes filhos por meio de **props**.

## FormularioTarefa.jsx

Esse componente foi criado para separar a parte do formulário da aplicação.  
Ele é responsável por exibir:

- o campo de texto;
- o botão de adicionar tarefa.

Nesse componente foram usadas **props** para receber:

- `input`
- `setInput`
- `adicionarTarefa`

Assim, o componente consegue mostrar o valor digitado e atualizar o estado que está no componente pai (`App.jsx`).

## ListaTarefas.jsx

Esse componente é responsável por mostrar a lista de tarefas cadastradas.  
Ele recebe via **props**:

- `tarefas`
- `removerTarefa`

Quando existem tarefas, o componente usa o método `map()` para percorrer o array e exibir cada item na tela.

Quando a lista está vazia, o componente mostra uma mensagem informando que ainda não há tarefas adicionadas.

## Conceitos do React aplicados

## JSX

Foi utilizado **JSX** para construir a interface da aplicação de forma parecida com HTML, mas dentro do JavaScript.

## Componentes

A aplicação foi dividida em componentes para melhorar a organização do código:

- `App`
- `FormularioTarefa`
- `ListaTarefas`

Essa separação deixa o projeto mais limpo, reutilizável e fácil de manter.

## Props

As **props** foram utilizadas para passar informações e funções do componente pai para os componentes filhos.

Exemplos:
- `input`
- `setInput`
- `adicionarTarefa`
- `tarefas`
- `removerTarefa`

## useState

O hook **useState** foi utilizado para criar estados no componente principal.

Exemplos:
```jsx
const [tarefas, setTarefas] = useState([]);
const [input, setInput] = useState('');
```

Isso permitiu atualizar a interface automaticamente sempre que o usuário adiciona ou remove uma tarefa.

## Manipulação de arrays

Foram utilizados métodos de array do JavaScript para controlar a lista de tarefas:

- `map()`: para listar as tarefas na tela;
- `filter()`: para remover uma tarefa específica;
- operador spread `...`: para criar um novo array ao adicionar itens.

## Estilização

A estilização foi separada em arquivos CSS diferentes para organizar melhor o projeto:

- `App.css`: estilo geral da aplicação;
- `FormularioTarefa.css`: estilo do formulário;
- `ListaTarefas.css`: estilo da lista de tarefas.

Essa separação melhora a manutenção e facilita a identificação de cada parte visual do sistema.
