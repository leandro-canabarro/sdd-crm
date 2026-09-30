# Contrato do laboratório — Nexo CRM

Este documento fixa decisões de produto para tornar as entregas comparáveis. Ele não substitui a especificação criada e refinada pelo participante. Mudanças nesses contratos exigem ajustar material e verificações juntos.

## Progressão e integração

Uma única issue acompanha três blocos de entrega:

| Etapas | Branch criada a partir de `main` atualizada | Integração |
|---|---|---|
| 1–2 | `feature/clientes-solicitacoes` | PR, revisão e merge na etapa 2 |
| 3–4 | `feature/orcamentos-acompanhamento` | PR, revisão e merge na etapa 4 |
| 5–6 | `feature/validade-orcamentos` | PR, revisão e merge na etapa 6 |

Nas etapas 1, 3 e 5, o push na branch correspondente valida todos os arquivos e
libera a próxima etapa do mesmo bloco. Nas etapas 2, 4 e 6, a abertura ou
atualização do PR para `main` valida o incremento; o merge o valida novamente.
Somente o merge validado publica o próximo bloco ou, na etapa 6, a conclusão.
Um push sem PR não avança as etapas 2, 4 ou 6.

As verificações são cumulativas. Aguarde a execução e a próxima lição antes de
continuar. Faça commits separados de especificação, implementação e testes
conforme as mudanças reais, sem fabricar commits vazios.

Em cada PR, solicite **Copilot Code Review no GitHub**. Na etapa 4, use também
o **Coding Agent** para implementar próximos contatos no segundo PR, aberto como
draft. Essas atividades são obrigatórias; acesso e políticas devem ser
conferidos na preparação do ambiente. Não atribua a issue inteira ao agente nem delegue etapas futuras.

Avalie sugestões, aplique correções necessárias, publique novos commits e confira
os resultados. Solicite nova revisão após correções relevantes: ela não é
necessariamente automática. A revisão da IA não substitui a avaliação humana.
Guarde links para a sessão do agente, revisões e verificações automáticas nos PRs e em
`docs/delivery.md`. Os workflows validam o incremento correspondente, não detectam automaticamente
o uso dessas ferramentas. Se não houver achados, registre essa avaliação sem
inventar uma correção.
Fechar sem merge não conclui. Revisão humana é necessária, mas não há checkbox,
frase ou referência exata como gate. O link à issue é opcional e não deve usar
palavras de fechamento que antecipem o encerramento automático.

## Fases SDD e artefatos

Cada bloco usa as skills `sdd-*` de `.github/skills/` e registra os artefatos em `.specs/NNN-slug/`
(modelos em `.specs/_templates/`, princípios em `.specs/constitution.md`):

| Etapa | Pasta em `.specs/` | Entrega verificada | Liberação |
|---|---|---|---|
| 0 | Constituição e aplicação inicial do Nexo CRM | Ambiente conferido e aplicação reproduzível | Verificações da aplicação antes de publicar a etapa 1; acessos conferidos pelo participante |
| 1 | `001-customers-requests` | Fases 0–6: decisões humanas e especificação aprovada, sem código de domínio | Push validado |
| 2 | `001-customers-requests` | Clientes, solicitações e evidências por critério | Primeiro PR, revisões e merge validado |
| 3 | `002-quotes-follow-up` | Especificação de orçamentos, implementação e evidências | Push validado |
| 4 | `002-quotes-follow-up` | Evolução da especificação aprovada, próximos contatos pelo Coding Agent e evidências | Segundo PR, revisões e merge validado |
| 5 | `003-quote-validity` | Especificação de evolução, validade, migração e evidências | Push validado |
| 6 | Todas | Jornada completa e `docs/delivery.md` | Terceiro PR, revisões, merge validado e encerramento |

Cada etapa tem uma entrega; somente a 6 valida a entrega completa. As verificações
anteriores protegem o incremento e as regressões, sem exigir funcionalidades futuras.
Na etapa 4, preserve os IDs de orçamentos e acrescente os de acompanhamento.

`npm run verify:specs -- <pasta> --stage <fase>` valida os artefatos até aquela
fase (`discover`, `specify`, `clarify`, `design`, `tasks`, `analyze`).
Use `--stage inputs` antes de escrever a análise. Revise os insumos e registre
uma única `Decisão: APPROVE`; só então use `--seal` para registrar sua versão em
`analysis.md`. Alterar descoberta, especificação, decisões, design, tarefas,
constituição, este contrato ou `frontend/DESIGN.md` exige nova análise.
Marcar tarefas concluídas não altera sua definição aprovada.

`npm run verify:specs -- --step N` é o comando usado nos workflows: exige a
aprovação vigente e a rastreabilidade `REQ` → `AC` → design → `T` → evidência
do incremento. Só N=6 exige o documento final com seções de nível 2 `Cenário`,
`Critérios`, `Resultado`, `Limitações` e `Revisões e integrações`.
Essa checagem é estrutural: não autentica aprovação humana nem comprova que os
testes registrados foram executados. Analise a qualidade e confira os logs reais.
Arquitetura comum: backend `modules/<domínio>/{routes,service,repository}.ts`; frontend
`features/<domínio>` compondo `frontend/src/ui`. Siga a referência `/?preview=ui`
e `frontend/DESIGN.md`, sem antecipar os comportamentos demonstrados pela prévia.

## Ambiente e comandos durante toda a jornada

O README da cópia é substituído pelo toolkit. Use a issue e este contrato para
retomar o trabalho. Node 24 LTS (>=24.13, <25), npm, VS Code/Codespaces e acesso
ao Copilot no editor e no GitHub são pré-requisitos. `Copilot Setup Steps`
prepara Node, dependências e Chromium na nuvem; não valida a entrega por você.

| Comando | Resultado esperado |
|---|---|
| `npm ci` | Instalar versões do lockfile, após preparar o ambiente |
| `npm run dev` | API em 3001 e interface em 5173 |
| `npm run check` | Tipos, testes básicos e compilação |
| `npm run verify:specs -- --step N` | Artefatos cumulativos; documento final somente na etapa 6 |
| `npm run test:e2e` | Verificação da aplicação inicial, sem critérios comerciais |
| `WORKSHOP_STEP=N npm run test:acceptance` | Critérios cumulativos de API, com N entre 2 e 6 |
| `WORKSHOP_STEP=N npm run test:e2e` | Critérios cumulativos no navegador, com N entre 2 e 6 |
| `npx playwright install chromium` | Preparar o navegador se ainda não estiver instalado |

Os testes comerciais ficam vermelhos até implementar a etapa. O E2E usa 43001/45173
e banco temporário; não reutiliza o servidor aberto nem o banco `backend/crm.db`.
Se essas portas estiverem ocupadas, finalize sua execução anterior; não habilite
reutilização de um servidor desconhecido. Nunca versione o banco local.

Na nuvem, acompanhe os logs e confira o diff antes de **Approve and run workflows**,
quando solicitado. Ao terminar a delegação, confira `git status` e use
`git pull --ff-only` na branch do bloco. Não publique alterações concorrentes
enquanto o agente trabalha nem sobrescreva mudanças locais se houver divergência.

Falhas aparecem por verificação na issue e nos logs da etapa atual. Corrija e
publique na mesma branch/PR. Para falha na publicação da lição, use
**Re-run failed jobs**. Não reinicie a preparação se a issue já existir. Se houver
interrupção na troca de workflows, habilite somente a etapa correspondente à
última lição publicada. Não faça push vazio para avançar.

## Dados e regras

- Cliente: `id`, `name` obrigatório (após trim), `email` obrigatório e válido; `phone` opcional. Email repetido é permitido: não é identificador de pessoa.
- Solicitação: `id`, `customerId` existente, `description` obrigatória após trim.
- Uma solicitação pode ter vários orçamentos independentes. Não há versionamento automático nem exclusão no MVP.
- Orçamento: `id`, `requestId` existente, `amountCents` inteiro positivo e seguro, `status`.
- Estados persistidos: `draft`, `sent`, `approved`, `rejected`. Rótulos visuais em português.
- Criação sempre em `draft`. Transições: `draft → sent → approved|rejected`. Estados finais não reabrem.
- Dados do orçamento podem ser editados em qualquer estado. PATCH não é uma transição de estado.
- Valores são BRL em centavos inteiros. A interface aceita reais e converte de forma exata; rejeita mais de duas casas decimais.
- Próximo contato (`nextContactOn`, etapa 4): data `YYYY-MM-DD` ou `null`. Hoje é pendência; atrasado é estritamente anterior a hoje. A lista de pendências inclui apenas enviados (e expirados na etapa 5); rascunhos e decisões encerradas não entram.
- Validade (`validUntil`, etapa 5): data real `YYYY-MM-DD`, obrigatória para enviar. Rascunhos podem ter validade nula. Criar/editar não pode deixar enviado ou encerrado sem validade depois da migração.
- Relógio de negócio: calendário de `America/Sao_Paulo`, nunca comparação lexical de timestamps UTC.
- Válido até o fim do dia informado. Apenas `sent` com validade anterior a hoje tem `effectiveStatus = expired`.
- Prorrogar para hoje ou depois retorna o estado efetivo a `sent`. Aprovados/recusados continuam assim mesmo com data antiga.
- Expirado não pode ser aprovado/recusado antes de prorrogar a validade. Edição não muda o estado comercial.
- Migração na etapa 5: registros não rascunho sem validade recebem a data de negócio no momento da migração, uma única vez. Explicar essa decisão e suas limitações na especificação; não renovar a cada inicialização.
- Datas usadas nos testes são fixas e independentes do dia de execução.

## API

Respostas individuais são objetos JSON; listagens são arrays. IDs positivos numéricos. POST retorna 201; PATCH/transição, 200. Não há envelope de sucesso.

| Método e rota | Entrada / resultado |
|---|---|
| `GET /api/health` | `{ "status": "ok", ... }` |
| `POST /api/customers` | `{ name, email, phone? }` |
| `GET /api/customers` | Todos os clientes em ordem de ID |
| `POST /api/requests` | `{ customerId, description }` |
| `GET /api/requests` | Todas as solicitações em ordem de ID |
| `POST /api/quotes` | `{ requestId, amountCents, validUntil? }` |
| `GET /api/quotes` | Todos os orçamentos em ordem de ID |
| `GET /api/quotes/:id` | Orçamento ou 404 |
| `PATCH /api/quotes/:id` | Campos presentes entre `amountCents`, `validUntil`, `nextContactOn`; nunca `status` |
| `POST /api/quotes/:id/transition` | `{ status: "sent" | "approved" | "rejected" }` |
| `GET /api/quotes?followUp=due` | Pendências hoje/atrasadas |
| `GET /api/quotes?status=expired` | Filtrar pelo estado efetivo; aceitar também demais estados |

Campos da resposta de orçamento na entrega final: `id`, `requestId`, `amountCents`, `status`, `effectiveStatus`, `validUntil`, `nextContactOn`. O frontend usa o estado efetivo retornado pela API em listas e detalhes, sem recalcular com outro relógio.

Erros: `{ "error": { "code": "...", "message": "mensagem acionável" } }`. Usar 400 para entrada/consulta inválida, 404 para recurso/vínculo inexistente, 409 para transição inválida, 500 para falha inesperada com log no servidor. Não retornar sucesso fictício nem esconder erro na interface.

## Interface e acessibilidade

Formulários com labels em português, botões operáveis por teclado, estado vazio,
envio em andamento e erro visível. Os nomes acessíveis abaixo são contratos dos
testes. Layout, tokens e componentes seguem `frontend/DESIGN.md` e a prévia
`/?preview=ui`: formulário e lista em duas colunas no desktop, uma coluna no
celular. Decisões de organização dentro dessa referência devem ser justificadas
na especificação, sem recriar estilos ou implementar etapas futuras.

Apresentar clientes e solicitações em listas semânticas (`ul`/`ol` com `li`),
incluindo email do cliente e descrição da solicitação nos itens. O navegador de
aceite identifica esses dados sem depender de classes CSS.

- Etapa 2: `Nome do cliente`, `Email`, `Cadastrar cliente`; `Cliente`, `Descrição do serviço`, `Registrar solicitação`.
- Etapa 3: `Solicitação`, `Valor em reais`, `Criar orçamento`. Cada orçamento em um `article` com nome acessível `Orçamento N`; ações `Enviar`, `Aprovar`, `Recusar`, `Salvar alterações`; edição `Valor em reais`.
- Etapa 4: campo `Próximo contato`, filtro `Acompanhamento`, opções de valor `all` e `due`.
- Etapa 5: campo `Validade` na criação/edição e filtro `Situação` com valores de estado efetivo e `all`.
- Mostrar valor em moeda brasileira e rótulos `Rascunho`, `Enviado`, `Aprovado`, `Recusado`, `Expirado`.

## Contrato técnico para testes

Manter export `createApp({ dbPath, today })` em `backend/src/app.ts`, retornando `{ app, close }`. `today` é função opcional que retorna uma data de negócio; o padrão usa o fuso acima. Só os testes injetam um relógio. Não criar endpoint para alterar o relógio nem ler datas de teste a partir de entrada HTTP.

Os testes de API usam bancos temporários e portas dinâmicas; o E2E usa o ambiente
isolado descrito acima. `close()` fecha SQLite após o servidor HTTP ser encerrado.
As camadas são as definidas neste contrato. Decomposição dentro delas, nomes
internos de tabelas e consultas são decisões do participante.

### Banco anterior à validade

Na etapa 5, crie `tests/fixtures/pre-validity.sql` a partir do esquema e do
controle de migrações da versão integrada na etapa 4. Esse arquivo SQL deve
recriar um banco anterior à validade com os dados fictícios abaixo; não é uma
cópia do banco local nem uma solução pronta de migração. Não inclua dados reais.
Os nomes internos de tabelas continuam livres.

- Cliente de ID 1: Ana, `ana@example.test`.
- Solicitação de ID 1, ligada ao cliente 1: `Manutenção da sala comercial`.

| ID do orçamento | ID da solicitação | Centavos | Estado persistido | Próximo contato |
|---|---|---|---|---|
| 1 | 1 | 10000 | `draft` | `null` |
| 2 | 1 | 125050 | `sent` | `2030-06-14` |
| 3 | 1 | 20000 | `approved` | `2030-06-15` |
| 4 | 1 | 30000 | `rejected` | `2030-06-16` |

O aceite das etapas 5–6 executa esse SQL em um banco temporário **antes** de
iniciar a versão atual em `2030-06-15`. Confere os vínculos, valores, decisões e
contatos; os três não rascunhos recebem validade `2030-06-15`, o rascunho continua
sem validade. Reinicia em `2030-06-16` e `2030-06-17`: a validade não muda e só
o enviado passa a expirado. Ausência do arquivo, SQL inválido ou divergência
de comportamento bloqueiam o aceite. Revise a origem do esquema contra a
entrega anterior; o teste não autentica essa origem.
