# PRD — GitHub Repository Finder
**Product Requirements Document**

## 1. Visão Geral do Projeto

### 1.1. Descrição
O GitHub Repository Finder é uma aplicação web que permite pesquisar repositórios públicos do GitHub por meio de palavras-chave.

O usuário informa um termo no campo de pesquisa e pressiona ENTER. A aplicação consulta a API oficial do GitHub e apresenta os dez repositórios mais relevantes, ordenados pelo número de estrelas.

### 1.2. Objetivo
Desenvolver uma aplicação simples, intuitiva e visualmente agradável, proporcionando uma experiência eficiente de pesquisa de repositórios.

O projeto também tem como objetivo aplicar conhecimentos de desenvolvimento front-end, manipulação do DOM, consumo de APIs e programação assíncrona.

### 1.3. Público-alvo
Desenvolvedores e usuários interessados em descobrir, explorar e consultar projetos disponíveis no GitHub.

---

# 2. Requisitos Funcionais
Esta seção descreve o comportamento esperado da aplicação e as funcionalidades que devem ser implementadas.

## 2.1. Pesquisa de Repositórios
- Disponibilizar um campo de pesquisa para o usuário informar uma palavra-chave.
- A pesquisa deve ser executada exclusivamente quando o usuário pressionar a tecla ENTER.
- Não executar pesquisas automaticamente durante a digitação.
- Não realizar pesquisas por meio de um botão.
- Utilizar o termo informado para consultar a API do GitHub.
- Retornar no máximo dez repositórios por pesquisa.
- Ordenar os resultados pelo número de estrelas, em ordem decrescente.

## 2.2. Exibição dos Resultados
Cada repositório encontrado deve ser apresentado em um cartão individual, contendo:

- **Autor:** foto de perfil e nome do proprietário do repositório.
- **Nome:** nome do repositório.
- **Descrição:** descrição disponibilizada pelo proprietário.
- **Linguagem:** principal linguagem de programação utilizada.
- **Estrelas:** quantidade de estrelas recebidas pelo repositório.
- **Link:** acesso direto à página do repositório no GitHub.

Os resultados devem ser organizados de maneira clara, facilitando a leitura e comparação entre os projetos.

## 2.3. Estados da Aplicação

### Loading State (Carregamento)
- Exibir um indicador visual de carregamento enquanto a requisição estiver sendo processada.
- O indicador deve aparecer após o início da pesquisa.
- Remover o indicador assim que a requisição for concluída ou apresentar erro.
- Evitar que resultados anteriores sejam confundidos com os resultados da nova pesquisa.

### Empty State (Sem Resultados)
- Caso a API não encontre repositórios correspondentes ao termo pesquisado, apresentar uma mensagem informativa.
- A mensagem deve indicar que nenhum repositório foi encontrado.
- Manter o campo de pesquisa disponível para uma nova consulta.

### Error State (Erro)
- Caso ocorra uma falha na requisição ou a API retorne um erro, apresentar uma mensagem amigável.
- Evitar apresentar mensagens técnicas ou detalhes desnecessários ao usuário.
- Manter a aplicação funcional para permitir novas tentativas de pesquisa.

---

# 3. Diretrizes Visuais e Experiência do Usuário

Esta seção define a identidade visual e os padrões de interface que devem ser seguidos durante o desenvolvimento.

## 3.1. Identidade Visual
- Utilizar um tema escuro (Dark Theme) como padrão da aplicação.
- Priorizar conforto visual, legibilidade e simplicidade.
- Adotar uma aparência moderna, minimalista e profissional.
- Utilizar elementos visuais inspirados na identidade do GitHub, sem reproduzir integralmente sua interface.
- Evitar excesso de elementos decorativos, sombras e gradientes.

## 3.2. Paleta de Cores
Utilizar as seguintes cores de maneira consistente:

| Elemento | Cor |
|---|---|
| Fundo principal | #0D1117 |
| Fundo secundário | #161B22 |
| Fundo dos cartões | #21262D |
| Texto principal | #E6EDF3 |
| Texto secundário | #8B949E |
| Destaque principal | #2F81F7 |
| Destaque ao passar o cursor | #1F6FEB |
| Bordas | #30363D |
| Sucesso | #3FB950 |
| Erro | #F85149 |

Evitar o uso de preto absoluto (#000000) como fundo principal.

## 3.3. Tipografia
- Utilizar fontes modernas, sem serifa e de fácil leitura.
- Estabelecer hierarquia visual entre títulos, nomes dos repositórios e informações secundárias.
- Evitar tamanhos de fonte excessivamente pequenos.
- Manter consistência nos pesos e tamanhos tipográficos.

## 3.4. Layout e Componentes
- Desenvolver uma interface limpa e organizada.
- Destacar o campo de pesquisa como principal elemento da aplicação.
- Apresentar os repositórios em cartões individuais.
- Utilizar bordas discretas para separar os cartões do fundo.
- Aplicar efeitos sutis de interação ao passar o cursor sobre elementos clicáveis.
- Organizar as informações dos repositórios de maneira hierárquica.
- Utilizar ícones quando contribuírem para a compreensão das informações.

## 3.5. Responsividade
- Garantir o funcionamento em computadores, tablets e dispositivos móveis.
- Utilizar layouts flexíveis.
- Adaptar os cartões de resultados ao tamanho da tela.
- Evitar rolagem horizontal.
- Preservar a legibilidade e a organização dos elementos em telas menores.

## 3.6. Acessibilidade
- Manter contraste adequado entre textos e fundos.
- Utilizar identificações acessíveis no campo de pesquisa.
- Garantir navegação por teclado.
- Disponibilizar indicadores visuais de foco.
- Não depender exclusivamente de cores para comunicar estados da aplicação.

---

# 4. Requisitos e Decisões Técnicas
Esta seção determina como as funcionalidades devem ser implementadas e quais tecnologias devem ser utilizadas.

## 4.1. Tecnologias
- HTML5: estruturação da aplicação.
- CSS3: estilização e responsividade.
- JavaScript puro (Vanilla JavaScript): lógica, interatividade e manipulação do DOM.
- GitHub REST API: obtenção dos dados dos repositórios.

Não utilizar frameworks ou bibliotecas externas sem necessidade ou autorização prévia.

## 4.2. Integração com a API do GitHub

Utilizar o seguinte endpoint:

`https://api.github.com/search/repositories?q={PALAVRA-CHAVE}&sort=stars&per_page=10`

Substituir `{PALAVRA-CHAVE}` pelo termo informado pelo usuário.

### Dados necessários da resposta
A API deve fornecer os seguintes campos para a construção dos cartões:

| Informação | Campo da API |
|---|---|
| Nome do autor | `owner.login` |
| Foto do autor | `owner.avatar_url` |
| Nome do repositório | `name` |
| Descrição | `description` |
| Linguagem principal | `language` |
| Quantidade de estrelas | `stargazers_count` |
| Link do repositório | `html_url` |

## 4.3. Requisições HTTP
- Utilizar a função `fetch()` para realizar as requisições.
- Implementar funções assíncronas utilizando `async/await`.
- Envolver a requisição em uma estrutura `try/catch`.
- Verificar a propriedade `response.ok` antes de processar os dados.
- Caso a resposta HTTP não seja bem-sucedida, tratar o erro adequadamente.
- Processar os dados retornados no formato JSON.
- Tratar possíveis falhas de conexão e respostas inesperadas da API.

## 4.4. Gerenciamento de Eventos
- Todos os eventos da aplicação devem ser definidos exclusivamente no JavaScript.
- Utilizar `addEventListener()` para registrar os eventos.
- Não utilizar atributos de eventos diretamente no HTML, como `onclick`, `onkeyup` ou `onsubmit`.
- Registrar o evento de teclado no campo de pesquisa.
- Executar a busca somente quando a tecla ENTER for pressionada.

## 4.5. Manipulação do DOM
- Utilizar JavaScript para criar e atualizar dinamicamente os cartões de resultados.
- Atualizar a interface conforme o estado da requisição.
- Evitar recarregamentos desnecessários da página.
- Limpar ou atualizar os resultados anteriores conforme o fluxo de pesquisa.
- Utilizar métodos seguros de manipulação do DOM, evitando inserir dados externos diretamente como HTML sem tratamento.

## 4.6. Tratamento de Dados
- Garantir que a aplicação lide com descrições ausentes ou nulas.
- Tratar repositórios sem linguagem principal identificada.
- Formatar a quantidade de estrelas para facilitar a leitura.
- Garantir que os links externos direcionem corretamente ao GitHub.

---

# 5. Critérios de Aceitação

A aplicação será considerada funcional quando atender aos seguintes critérios:

- [ ] O usuário consegue informar um termo no campo de pesquisa.
- [ ] A pesquisa é executada somente ao pressionar ENTER.
- [ ] A aplicação consulta corretamente a API do GitHub.
- [ ] São exibidos no máximo dez repositórios por pesquisa.
- [ ] Os resultados são ordenados por quantidade de estrelas.
- [ ] Os cartões apresentam todas as informações especificadas.
- [ ] Os links direcionam corretamente aos repositórios.
- [ ] O Loading State é exibido durante a requisição.
- [ ] O Empty State é exibido quando não existem resultados.
- [ ] O Error State é exibido quando ocorre uma falha.
- [ ] A interface mantém o tema escuro definido.
- [ ] A aplicação funciona em diferentes tamanhos de tela.
- [ ] Nenhum evento está definido diretamente no HTML.

---

# 6. Diretrizes Gerais para o Desenvolvimento com IA

- Seguir integralmente os requisitos funcionais, visuais e técnicos deste documento.
- Respeitar a identidade visual e a paleta de cores estabelecidas.
- Não implementar funcionalidades que não estejam previstas neste PRD sem autorização.
- Priorizar código simples, organizado, legível e de fácil manutenção.
- Preservar a separação de responsabilidades entre HTML, CSS e JavaScript.
- Não modificar funcionalidades existentes sem necessidade.
- Antes de implementar alterações, analisar a estrutura atual do projeto.
- Validar o funcionamento das funcionalidades após cada implementação.
- Caso exista alguma ambiguidade ou conflito entre requisitos, solicitar esclarecimentos antes de tomar decisões importantes.

**Princípio fundamental:** a aplicação deve priorizar simplicidade, funcionalidade, consistência visual e qualidade de código.