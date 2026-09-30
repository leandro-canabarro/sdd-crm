<!-- nexo:lesson:setup -->
# Preparar o ambiente

Prepare sua cópia do Nexo CRM no GitHub Codespaces para começar o exercício.

**Entrega desta etapa:** aplicação funcionando e branch `feature/clientes-solicitacoes` criada.

A preparação automática verifica o projeto e publica a Etapa 1. Você também precisa
confirmar que consegue executar a aplicação e usar os recursos do Copilot no seu ambiente.

## Antes de abrir o ambiente

Você fará todo o exercício no **GitHub Codespaces**, pelo navegador. Não é
necessário instalar ferramentas no seu computador.

Confirme o acesso ao **Copilot Chat**, ao **Coding Agent** e ao
**Copilot Code Review no GitHub**. Você precisa de permissão de escrita no
repositório `{{full_repo_name}}`, com **Codespaces** e **Actions** habilitados.

Se algum recurso estiver indisponível, peça ajuda antes de continuar. As atividades
com o Coding Agent e as revisões de PR serão feitas no GitHub.

| Bloco | Valor demonstrado | Como você trabalha |
|---|---|---|
| 1–2 | Recuperar o pedido de Ana | Plan → Agent Mode → primeiro PR e review |
| 3–4 | Encontrar quem precisa de retorno | Agent Mode → delegação no PR → review |
| 5–6 | Evoluir validade sem perder dados | Análise de impacto → regressão → entrega |

## Atividade: criar seu Codespace

1. Clique com o botão direito no botão abaixo e escolha abrir o link em uma nova
   aba. Na página **Create Codespace**, mantenha a configuração padrão.

   [![Abrir no GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/{{full_repo_name}}?quickstart=1)

2. Confira o campo **Repository** antes de continuar:
   - Sua cópia: **`{{full_repo_name}}`**.
   - Não selecione o repositório original do template.
3. Clique no botão verde **Create Codespace**.
4. Aguarde o editor abrir no navegador e a preparação do ambiente terminar.
   As dependências são instaladas automaticamente.
5. Se solicitado, entre com sua conta do GitHub para acessar o **Copilot Chat**
   e aceite os termos apresentados.

## Atividade: conhecer e executar o projeto

1. No editor do Codespaces, abra o painel **Copilot Chat** pelo ícone de chat e
   selecione **Ask**.
2. Peça uma apresentação, sem alterar arquivos:

   ```text
   Explique brevemente a estrutura do Nexo CRM e o problema da empresa de serviços.
   Não implemente funcionalidades ainda.
   ```

3. Na barra lateral, abra **Run and Debug**, selecione **Iniciar Nexo CRM** e clique
   em **Start Debugging**. A configuração inicia a interface e a API.
4. No painel inferior, abra a aba **Ports**. Localize a porta **5173**, passe o
   mouse sobre o endereço e clique em **Open in Browser**.
5. Confirme a mensagem **Ambiente pronto: API e SQLite disponíveis.**
   Mantenha a visibilidade da porta como **Private**. Não apague código ou testes.
6. Volte à aba do Codespaces. No painel inferior, selecione **Terminal** e clique
   em `+` para abrir um novo terminal, sem interromper o servidor. Execute na raiz
   do projeto:

   ```bash
   npm run check
   ```

7. Volte à aba em que a aplicação está aberta e clique em
   **Consultar a referência de componentes**. Observe os exemplos de campos,
   botões e mensagens que serão usados nas telas. Essa prévia usa dados fictícios
   e não grava dados.
8. Volte ao editor do Codespaces. No painel **Explorer**, abra
   `frontend/DESIGN.md` para conhecer as regras de composição desses componentes.
9. No mesmo painel, abra `docs/brief.md` e leia o problema da empresa que o
   Nexo CRM deve resolver.

**Guarde este ponto de retorno:** a automação do exercício substitui o README da cópia.
Os comandos e a recuperação permanecem em `docs/contract.md` e nesta issue.
`npm run test:e2e` verifica se a aplicação inicial do Nexo CRM abre e se comunica com a API; nas etapas 2–6, use
`WORKSHOP_STEP=N npm run test:acceptance` e `WORKSHOP_STEP=N npm run test:e2e`,
trocando N pela etapa atual. Os testes das funcionalidades comerciais falham enquanto elas não forem implementadas.
Os testes no navegador usam as portas 43001/45173 e um banco temporário, sem interferir no servidor nem no banco usados durante o desenvolvimento.

<details>
<summary>Se houver bloqueio</summary>

- Se **Run and Debug** estiver vazio, abra a paleta de comandos e execute
  **Developer: Reload Window**.
- Alternativamente, execute `npm run dev` no terminal; não inicie duas instâncias
  ao mesmo tempo.
- Se a instalação automática falhou, consulte o log de criação do Codespace.
  Depois de corrigir o erro, execute `npm ci` na raiz do projeto.
- Se a porta 5173 não aparecer, confira os erros no terminal do servidor e use
  **Forward a Port** na aba **Ports**. Informe `5173` para encaminhar a porta.
- Se a tela informar falha ou ausência de resposta da API, confira o terminal
  da API e, após corrigir, clique em **Tentar novamente**. Isso refaz a verificação
  de disponibilidade sem recarregar a página; não libera uma etapa do exercício.
- Se o Copilot não responder, confira autenticação, acesso e políticas da sua conta.
- Ao terminar, pare seu Codespace pelo menu do ambiente ou pela página de Codespaces.

Se precisar de ajuda, comente **nesta issue**, sem abrir outra. Informe:

```text
Etapa:
Resultado esperado:
Resultado observado:
Comando e mensagem de erro:
Link da execução, se houver:
O que já conferi:
```

Remova tokens e dados pessoais. O pedido de ajuda não libera a próxima etapa.

</details>

## Atividade: criar sua branch de trabalho

No novo terminal, parta de `main` atualizada e crie **a branch da primeira entrega**:

```bash
git switch main
git pull --ff-only
git switch -c feature/clientes-solicitacoes
```

Se estiver retomando esse bloco, use `git switch feature/clientes-solicitacoes` em vez de
criá-la novamente. Confira o nome com `git branch --show-current`.
Não faça commits de trabalho diretamente em `main`. Ainda não precisa publicar
a branch: você fará o primeiro commit e push com a especificação na etapa 1.

## Próxima ação

Siga para a **Etapa 1** nesta issue: você vai escrever, revisar e publicar a
especificação na branch que acabou de criar. A etapa 2 completa a primeira
funcionalidade e ensina a abrir seu primeiro PR, revisar com o Copilot e integrar.
As próximas branches serão criadas quando você chegar aos outros blocos.

**Aguarde a validação e a próxima lição antes de continuar.** Use esta mesma
issue durante todo o exercício; não a feche pelos PRs.
Só avance quando o seu ambiente também atender aos critérios acima; a automação
não testa sua licença do Copilot nem substitui a conferência humana.

**Recuperação:** leia o erro na execução da etapa atual na aba **Actions**, corrija, faça commit e push
na branch do bloco (nas etapas 2, 4 e 6, isso também atualiza o PR).
Se a publicação da lição falhou, use **Re-run failed jobs** na execução. Não
reinicie a preparação após a criação da issue. Se um fluxo de automação estiver desabilitado,
habilite somente o correspondente à etapa atual na aba **Actions**.
Não use pushes vazios para tentar liberar etapas.
