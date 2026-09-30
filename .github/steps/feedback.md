<!-- nexo:feedback:{{ step_number }} -->
## Etapa {{ step_number }} — resultado das verificações

{% set checks = [
  ["spec", "Documentos de especificação da etapa", "npm run verify:specs -- --step N", "Leia o primeiro erro e volte à fase SDD responsável. Somente a etapa 6 exige docs/delivery.md; não preencha evidências que não ocorreram."],
  ["node", "Preparação do Node.js", "node --version", "Compare a versão com .nvmrc. Confira o erro de preparação nos logs antes de instalar dependências ou alterar arquivos."],
  ["dependencies", "Instalação das dependências", "npm ci", "Confira primeiro a preparação do Node e o erro de instalação. Preserve package-lock.json; não atualize versões só para esconder a falha."],
  ["types", "Verificação de tipos TypeScript", "npm run typecheck", "Abra o arquivo e a linha indicados pelo compilador. Corrija o contrato de tipos sem desabilitar o modo estrito."],
  ["unit", "Testes automatizados do projeto", "npm test", "Localize o primeiro teste que falhou e compare o resultado esperado com o observado. Corrija a implementação ou uma expectativa aprovada, sem enfraquecer verificadores."],
  ["build", "Compilação da aplicação", "npm run build", "Confira qual pacote falhou e a primeira mensagem da compilação. Preserve a arquitetura e o escopo da etapa."]
] %}
{% if step_number >= 2 %}
{% set checks = checks.concat([
  ["browser", "Preparação do Chromium", "npx playwright install chromium", "Confira o erro de instalação. Nos logs da nuvem, verifique também a preparação das dependências do sistema."],
  ["api", "Critérios cumulativos da API", "WORKSHOP_STEP=N npm run test:acceptance", "Compare o critério e a resposta mostrados no teste. Nas etapas 5–6, o cenário de migração também exige tests/fixtures/pre-validity.sql conforme o contrato."],
  ["e2e", "Critérios cumulativos no navegador", "WORKSHOP_STEP=N npm run test:e2e", "Abra o teste que falhou e o diagnóstico desta execução, quando disponível. Confira os nomes acessíveis e a resposta da API antes de mudar a interface."]
]) %}
{% endif %}

| Verificação | Resultado |
|---|---|
{%- for id, label, command, recovery in checks %}
{%- set outcome = results[id].outcome | default("skipped") %}
| {{ label }} | {% if outcome == "success" %}✅ Passou{% elif outcome == "failure" %}❌ Falhou{% elif outcome == "cancelled" %}⏹️ Interrompido{% else %}⏭️ Não executado{% endif %} |
{%- endfor %}

[Abra os logs desta execução]({{ run_url }}) para conferir os resultados.
Uma verificação não executada ou interrompida **não equivale a sucesso**.

{% for id, label, command, recovery in checks %}
{% if results[id].outcome == "failure" %}
### Como conferir: {{ label }}

Na raiz do projeto, execute `{{ command | replace("N", step_number) }}`.

{{ recovery }}
{% endif %}
{% endfor %}

Após corrigir, repita o comando que falhou. Se alterou arquivos, faça commit/push
na mesma branch; nas etapas 2, 4 e 6, mantenha o mesmo PR.

A estrutura documental não comprova qualidade de negócio. Confira os critérios
e as evidências do incremento atual. As etapas 1, 3 e 5 avançam após push validado;
as etapas 2 e 4 liberam o próximo bloco somente após revisão de código, avaliação humana e
merge validado. Somente a etapa 6 verifica `docs/delivery.md`, valida a entrega
completa e encerra o exercício depois do merge validado.

Se a falha foi de infraestrutura ou de publicação, confira a causa nos logs e,
após resolvê-la, use **Re-run failed jobs**. Não reinicie a preparação nem use
pushes vazios para avançar.
