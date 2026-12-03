# Plano de Implementação — GitHub Repository Finder

## 1. Objetivo

Este documento define a sequência de desenvolvimento do GitHub Repository Finder.

A implementação será dividida em duas etapas independentes e sequenciais, com o objetivo de reduzir erros, evitar alterações desnecessárias e facilitar a validação do código.

A IA deverá respeitar rigorosamente a ordem estabelecida e não poderá avançar para a próxima etapa sem autorização explícita do usuário.

## 2. Regras Gerais

- Consultar o plan.md antes de iniciar qualquer implementação.
- Respeitar o escopo definido para cada etapa.
- Não implementar funcionalidades que não estejam previstas no PRD.
- Não inventar requisitos, componentes ou comportamentos.
- Não modificar arquivos fora do escopo da etapa atual sem justificativa.
- Analisar o código existente antes de realizar alterações.
- Informar limitações quando não for possível validar algum requisito.
- Ao concluir cada etapa, apresentar um relatório de implementação.
- Aguardar autorização explícita do usuário antes de avançar.

---

# ETAPA 1 — Estrutura HTML e Funcionalidades JavaScript

## Objetivo

Desenvolver a estrutura da aplicação e implementar todas as funcionalidades necessárias para o funcionamento do buscador.

## Escopo

- Criar a estrutura semântica do HTML.
- Implementar o campo de pesquisa.
- Criar a estrutura dos cartões de repositórios.
- Implementar a integração com a API do GitHub.
- Implementar a lógica de pesquisa utilizando fetch, async/await e try/catch.
- Implementar o gerenciamento dos eventos exclusivamente no JavaScript.
- Implementar os estados de carregamento, ausência de resultados e erro.
- Preparar classes e identificadores para a estilização posterior.

## Restrições

- Não desenvolver a estilização visual nesta etapa.
- Não implementar animações ou efeitos visuais.
- Não adicionar funcionalidades extras.
- Não utilizar frameworks ou bibliotecas externas.
- Não iniciar a segunda etapa automaticamente.

## Critérios de conclusão

- Todas as funcionalidades previstas no PRD devem estar implementadas.
- A pesquisa deve funcionar exclusivamente com ENTER.
- A integração com a API deve funcionar corretamente.
- Os estados da aplicação devem estar implementados.
- O código deve estar organizado e sem erros conhecidos.

## Entrega

Ao concluir, apresentar:
- Arquivos criados e modificados.
- Funcionalidades implementadas.
- Testes realizados e respectivos resultados.
- Problemas ou limitações identificados.

Após a entrega, aguardar a aprovação do usuário.

---

# ETAPA 2 — Estilização CSS e Responsividade

## Objetivo

Implementar a identidade visual e a experiência de uso da aplicação, preservando integralmente as funcionalidades desenvolvidas na primeira etapa.

## Pré-requisitos

- A primeira etapa deve estar concluída.
- O usuário deve ter autorizado explicitamente o início da segunda etapa.
- A implementação HTML e JavaScript deve ser analisada antes da estilização.

## Escopo

- Desenvolver a identidade visual com tema escuro.
- Aplicar a paleta de cores definida no AGENTS.md.
- Estilizar o campo de pesquisa.
- Estilizar os cartões de repositórios.
- Estilizar os estados de carregamento, ausência de resultados e erro.
- Implementar os estados de foco e interação.
- Desenvolver o layout responsivo.
- Garantir consistência visual entre os componentes.

## Restrições

- Não modificar a lógica JavaScript.
- Não alterar funcionalidades existentes.
- Não adicionar funcionalidades extras.
- Não introduzir bibliotecas ou frameworks.
- Não modificar a identidade visual definida no plan.md.
- Não reestruturar o HTML sem necessidade técnica justificada.

## Critérios de conclusão

- A identidade visual deve seguir as diretrizes estabelecidas.
- A aplicação deve funcionar em diferentes tamanhos de tela.
- Todos os componentes devem estar devidamente estilizados.
- Os estados da aplicação devem apresentar tratamento visual adequado.
- As funcionalidades da primeira etapa devem continuar funcionando.

## Entrega

Ao concluir, apresentar:
- Arquivos criados e modificados.
- Decisões visuais adotadas.
- Ajustes de responsividade realizados.
- Testes realizados e respectivos resultados.
- Problemas ou limitações identificados.

---

# 3. Regra de Controle das Etapas

A IA deve executar somente a etapa explicitamente solicitada pelo usuário.

Os comandos de autorização serão:

- "Execute a etapa 1": iniciar a implementação HTML e JavaScript.
- "Execute a etapa 2": iniciar a implementação CSS, desde que a etapa 1 esteja concluída e aprovada.
- "Revise a etapa atual": analisar a implementação sem iniciar uma nova etapa.

A conclusão de uma etapa não representa autorização para iniciar a próxima.

Caso existam requisitos conflitantes, informações insuficientes ou problemas técnicos que impeçam a implementação, a IA deverá informar o problema e solicitar esclarecimentos antes de tomar decisões importantes.