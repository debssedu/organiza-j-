# OrganizaJá — CRUD demonstrativo

Sistema web responsivo de gerenciamento de atividades, feito com HTML, CSS e JavaScript puro. Todos os registros iniciais são fictícios.

## Funcionalidades CRUD
- **Create:** cadastrar atividades.
- **Read:** listar, pesquisar e filtrar registros.
- **Update:** editar dados e status.
- **Delete:** excluir registros com confirmação.

## Campos de cada registro
Título, descrição, categoria, prazo, prioridade e status.

## Recursos adicionais
- Painel com total, pendentes e concluídos.
- Busca por título, descrição ou categoria.
- Filtros por status e categoria.
- Exportação dos registros em arquivo JSON.
- Restauração dos dados fictícios de demonstração.
- Persistência com `localStorage`.

## Como executar
1. Extraia o arquivo ZIP.
2. Abra `index.html` no navegador.
3. Use os registros fictícios ou cadastre novos exemplos.

Não requer instalação, servidor ou banco de dados.

## Armazenamento
A aplicação utiliza a chave `organizaja_crud_demo_v1` no `localStorage`. Os dados permanecem no mesmo navegador e dispositivo. Limpar os dados do navegador pode removê-los. Não há sincronização em nuvem.

## Privacidade e demonstração
Não utilize informações pessoais ou reais. Os registros iniciais são dados fictícios, criados apenas para demonstrar as funções do sistema.

## Estrutura
- `index.html` — estrutura e formulário.
- `style.css` — identidade visual e responsividade.
- `script.js` — CRUD, filtros, exportação e armazenamento local.
