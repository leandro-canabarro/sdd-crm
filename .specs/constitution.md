# Constituição do projeto

Princípios imutáveis para toda funcionalidade do Nexo CRM. Uma especificação que viole um deles deve ser corrigida, não a constituição.

1. **Especificação primeiro.** Nenhum código de comportamento antes de decisões revisadas e `analysis.md` com APPROVE e versão atualizada dos insumos (`--seal` após análise). O registro de versão não substitui revisão humana.
2. **Rastreabilidade.** Todo requisito `REQ-NNN` tem critério `AC-NNN`, trecho de design, tarefa `T-NNN` e evidência.
3. **Contrato fixo.** `docs/contract.md` e os nomes acessíveis em pt-BR não mudam sem ajustar verificadores e documentação juntos.
4. **Dinheiro e tempo.** Valores em centavos inteiros; datas de negócio em `America/Sao_Paulo`; testes com relógio injetado.
5. **Camadas.** Backend `routes → service → repository`; apenas repositórios acessam SQLite.
6. **Componentes.** Telas compõem `frontend/src/ui` e seguem `frontend/DESIGN.md` e `/?preview=ui`, sem CSS paralelo. Novos componentes compartilhados exigem justificativa em `design.md`.
7. **Erros explícitos.** API e interface mostram falhas; sem sucesso fictício nem `catch` silencioso.
8. **Escopo mínimo.** Sem autenticação, serviços externos, PDF ou envio real. Não antecipar etapas futuras.
9. **Evidência real.** Só comandos executados e links reais contam; a confirmação da IA não é evidência.
10. **Humano decide.** Perguntas de negócio são respondidas por pessoas e registradas como `DEC-NNN` com a linha `Revisão humana:`.
11. **Incrementos antes do final.** Cada etapa tem sua entrega e suas verificações. Só a etapa 6 exige `docs/delivery.md`, valida o conjunto completo e encerra a jornada após merge validado.

## Idiomas

Documentação e interface em pt-BR. Identificadores de código, IDs (`REQ`, `AC`, `DEC`, `T`) e skills em inglês.
