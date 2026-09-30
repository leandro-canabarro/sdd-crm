<!-- nexo:lesson:review -->
## 🎉 Da ideia à entrega: você construiu o Nexo CRM!

<img src="https://octodex.github.com/images/jetpacktocat.png" alt="Octocat com um jetpack celebrando a conclusão do exercício" width="180" align="right">

**Parabéns, @{{login}}!** Você concluiu os seis passos e transformou um problema
de uma **pequena empresa de serviços** no **Nexo CRM**: acompanhar um pedido, registrar um
orçamento e saber quando retomar o contato com o cliente.

Mais do que gerar código, você praticou **decidir o que construir, orientar o
Copilot e verificar se a entrega corresponde ao que foi especificado**.

> [!IMPORTANT]
> **O resultado é uma jornada de negócio, não apenas uma tela funcionando.**
> Cliente → solicitação → orçamento → acompanhamento → decisão comercial.

### 💼 O que mudou para a equipe comercial?

| Antes | Com o CRM |
|---|---|
| Clientes e pedidos espalhados em mensagens | Clientes e solicitações reunidos, com dados persistidos |
| Dúvida sobre o valor e a situação de uma proposta | Orçamentos com valor total e estados comerciais explícitos |
| Retornos dependendo da memória | Próximos contatos e filtro de pendências |
| Propostas vencidas confundidas com negociações vigentes | Validade, expiração calculada e prorrogação |
| Mudanças sem clareza sobre o impacto | Critérios versionados e testes para proteger as regras |

### 🧭 O caminho que você percorreu

**Especificar → planejar → implementar → verificar → revisar → integrar**

Você realizou três ciclos de **branch → commits → PR → review com o Copilot →
ajustes → merge**: clientes e solicitações, fluxo comercial e evolução da validade.
Cada nova branch partiu de `main` atualizada, com feedback nesta mesma issue.

| Passo | Entrega | Prática que você leva para outros projetos |
|---|---|---|
| 1 · Especificação | Problema, limites e critérios observáveis | Resolver ambiguidades antes de pedir código |
| 2 · Clientes e solicitações | Primeira funcionalidade de ponta a ponta | Conectar interface, API e persistência |
| 3 · Orçamentos | Valores, transições e edição | Tornar regras de negócio explícitas |
| 4 · Próximos contatos | Acompanhamento delegado no PR | Preparar contexto, acompanhar o Coding Agent e conferir resultados |
| 5 · Validade | Expiração e prorrogação | Atualizar a especificação e avaliar impactos antes de implementar |
| 6 · Entrega | Demonstração, evidências e merge | Confrontar o resultado com os critérios de aceite |

### 🚀 Mostre o que você construiu

Abra a aplicação e conte a história de um cliente fictício:

1. Cadastre o cliente, registre uma solicitação e crie um orçamento.
2. Defina a validade, marque o envio e registre o próximo contato.
3. Encontre o orçamento no acompanhamento e explique sua situação.
4. Demonstre uma proposta expirada, prorrogue sua validade e registre a decisão.
5. Reinicie a API e mostre que os dados continuam disponíveis.

Use o [documento de entrega](https://github.com/{{full_repo_name}}/blob/main/docs/delivery.md)
para apresentar as evidências e a
[especificação](https://github.com/{{full_repo_name}}/tree/main/.specs)
para explicar as decisões.

<details>
<summary>💬 Faça uma retrospectiva em um comentário nesta issue</summary>

Não é uma nova etapa nem exige outro PR. Registre, com suas palavras:

```text
Uma ambiguidade que resolvi antes de implementar:
Uma decisão de revisão do Copilot que avaliei (mesmo sem correção necessária):
O que precisei explicitar para o agente de nuvem:
Um teste que protege uma regra importante:
Como expliquei a diferença entre enviado e expirado:
O que faria diferente na próxima entrega:
```

Prefira exemplos do seu projeto. “O Copilot disse que estava pronto” não é uma
evidência de comportamento correto.

</details>

### 🌱 E agora?

Escolha uma evolução pequena — por exemplo, buscar clientes pelo nome ou filtrar
orçamentos por valor — e repita o ciclo começando pelos critérios, não pelo código.
Essa exploração é opcional e não faz parte da conclusão deste exercício.

- [Explore outros exercícios do GitHub Skills](https://learn.github.com/skills).
- [Aprenda a integrar MCP com o Copilot](https://github.com/dev-pods/skills-integrate-mcp-with-copilot).
- [Conheça exemplos de customizações no Awesome Copilot](https://github.com/github/awesome-copilot).

---

> [!TIP]
> **Terminou por hoje? Pare seu Codespace** na [página de Codespaces](https://github.com/codespaces)
> para evitar consumo desnecessário de recursos.

> [!WARNING]
> Este CRM é um projeto de aprendizagem, sem autenticação ou controles de produção.
> Use somente dados fictícios e não exponha a aplicação publicamente com dados reais.
