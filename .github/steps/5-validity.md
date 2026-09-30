<!-- nexo:lesson:5 -->
# Etapa 5 — Uma mudança de negócio: validade

**Nova necessidade:** a equipe comercial não quer confundir propostas vencidas com negociações vigentes. Também precisa prorrogar a validade sem recriar tudo.

**Entrega:** validade, expiração e prorrogação com migração dos dados anteriores.

**Entrada:** merge da etapa 4 validado.

Ana retoma uma proposta antiga. A equipe pergunta: “Ainda podemos usar essa
condição comercial?”. Não basta adicionar um campo: já existem dados e decisões.

**Pare antes do código:** após criar a branch abaixo, atualize a especificação e registre
impacto nos filtros, transições, edição, dados existentes e testes.

> Analise a mudança de validade com base no contrato. Explique por que expirado deve ser derivado, não um estado persistido que depende de cron. Proponha migração e cenários de borda com relógio fixo. Aguarde minha revisão antes de implementar.

## Critérios

- Enviado com validade hoje permanece enviado; com validade passada aparece expirado.
- Só enviados expiram. Aprovados e recusados preservam suas decisões.
- Prorrogar a validade de um expirado para hoje ou depois o torna enviado novamente.
- Um expirado precisa de prorrogação antes da aprovação/recusa.
- Edição continua livre sem transformar PATCH em transição arbitrária.
- Detalhe, lista e filtros usam a mesma regra.
- A migração dos registros anteriores é testada, documentada e não renova propostas a cada inicialização.
- Dados inválidos, ausência de validade ao enviar e datas impossíveis têm erros explícitos.

## Atividade: evoluir o código de clientes, solicitações e orçamentos já integrado

Depois do merge validado do segundo PR, verifique `git status` e crie a terceira
branch a partir de `main` atualizada:

```bash
git switch main
git pull --ff-only
git switch -c feature/validade-orcamentos
```

Percorra as fases **0–6** em `.specs/003-quote-validity/`
com as skills `/sdd-*`; Analyze lista o impacto nos critérios de `001` e `002`.
Depois da revisão humana e de APPROVE, execute
`npm run verify:specs -- .specs/003-quote-validity --seal`.
Revise a mudança antes de implementar e registre-a separadamente:

```bash
git add .specs/003-quote-validity
git diff --cached
git commit -m "docs: definir validade e impacto nas negociações"
```

Ainda não publique: implemente as novas regras e seus testes primeiro.
Se estiver retomando, use `git switch feature/validade-orcamentos`.

## Atividade: proteger a entrega anterior

Antes de mudar o código, crie dados fictícios na aplicação integrada: um
rascunho, um enviado e uma decisão encerrada. Pare a API e faça uma cópia do
banco de treinamento **fora do repositório**. Não a versione.

Use `/sdd-analyze` para comparar o comportamento anterior e o novo.
Escreva primeiro um teste que exponha a necessidade de validade; confirme a
falha pelo motivo esperado, não por erro de ambiente. Após revisar o plano,
use `/sdd-implement` em Agent, indicando etapa 5.

Antes de alterar o esquema, prepare `tests/fixtures/pre-validity.sql` a partir
do esquema e do controle de migrações integrados na etapa 4. Use os registros
fictícios da seção **Banco anterior à validade** de `docs/contract.md`. Versione
esse SQL junto aos testes, nunca o banco local. Não use o esquema novo para
simular um banco antigo.

O aceite já abre esse banco antes de iniciar a versão nova, confere os quatro
estados e reinicia com relógio fixo em dias diferentes. A validade não pode ser
renovada. O contrato não impõe nomes internos de tabelas: o SQL vem do seu desenho.
Acrescente testes específicos da sua migração quando o desenho exigir.

**Demonstre o valor:** inicie a versão nova sobre os dados anteriores. Compare
IDs, valores e decisões, reinicie e confira novamente. Mostre um enviado com
validade passada, prorrogue e verifique sua volta à negociação. Não crie endpoint
para mudar o relógio do produto; use `today` apenas nos testes.

<details>
<summary>Se houver bloqueio</summary>

Arquivo SQL ausente ou inválido é falha de preparação, não demonstração de uma
regra de negócio. Confira a origem do esquema e os dados exigidos antes de
avaliar a migração. Se a validade muda após reiniciar, compare o primeiro
resultado com a reabertura em outro dia. Não recrie o banco para esconder a
falha; peça ajuda nesta issue com o teste e a mensagem original.

</details>

## Atividade: implementar e publicar a mudança

Execute `npm run check`,
`WORKSHOP_STEP=5 npm run test:acceptance` e `WORKSHOP_STEP=5 npm run test:e2e`.
Na especificação, mostre um critério anterior alterado e a regressão que seus testes
evitam. Use `/sdd-verify` para registrar a migração e as evidências do incremento
em `.specs/003-quote-validity/verification.md`; execute
`npm run verify:specs -- --step 5`. Ainda não crie `docs/delivery.md` nem abra PR:
a etapa 6 consolida a entrega final. Revise e prepare os arquivos com **Stage Changes**:

```bash
git diff --cached
git commit -m "feat: aplicar validade e prorrogação"
git push -u origin feature/validade-orcamentos
```

A automação publica a próxima lição nesta mesma issue após validar o push.
Aguarde a execução concluir e a próxima lição aparecer. Continue na mesma
branch; a etapa 6 orienta a revisão e o terceiro PR para concluir o projeto.
