# Nexo CRM: o problema que vamos resolver

Uma pequena empresa organiza serviços de manutenção para escritórios. A equipe de atendimento recebe pedidos; a equipe comercial negocia e acompanha os orçamentos. Ambas usarão o Nexo CRM, sem contas individuais neste treinamento.

Hoje, um pedido pode estar em uma conversa e seu orçamento em uma planilha. Quando um cliente pede retorno, eles não sabem se a proposta foi enviada, se já houve uma decisão ou qual era a próxima ação. O problema não é falta de mensagens: é falta de contexto comercial acessível.

## Um pedido que acompanha sua construção

Ana, da **Oficina Horizonte**, solicita manutenção de uma sala comercial. Use
`ana@example.test` e apenas dados fictícios. O orçamento será de **R$ 1.250,50**.
Ana pede um retorno; depois, a equipe percebe que propostas antigas continuam
parecendo vigentes. Esse mesmo caso atravessa as três entregas:

| Entrega | Pergunta respondida | Demonstração de valor |
|---|---|---|
| Clientes e solicitações | Quem pediu e o que precisa? | Recuperar o pedido após reiniciar a API |
| Orçamentos e acompanhamento | Qual é a proposta e quem precisa de retorno? | Encontrar Ana no filtro de pendências |
| Validade | Ainda podemos negociar essa proposta? | Distinguir expiração, prorrogar e preservar decisões |

## Referência de experiência, não uma tela pronta

```text
Nexo CRM
Clientes e solicitações
  Ana · Oficina Horizonte → Manutenção da sala comercial

Orçamentos                 Acompanhamento: [Todos / Pendentes]
  Orçamento N · R$ 1.250,50 · Enviado
  Próximo contato: [data]   [Salvar alterações]
  [Aprovar] [Recusar]
```

Este esquema orienta a leitura; o layout e os componentes compartilhados estão
em `frontend/DESIGN.md` e na prévia `/?preview=ui`. Os nomes acessíveis obrigatórios
estão no contrato. A prévia não implementa o CRM; a validade só será construída na etapa 5.

## Perguntas que a solução precisa responder

- Quem é o cliente e o que solicitou?
- Qual é o valor proposto e a situação do orçamento?
- Quem precisa de contato hoje ou está com retorno atrasado?
- Depois da evolução do produto: essa proposta ainda está dentro da validade?

## Entrega de valor

A equipe comercial deve cadastrar um cliente fictício, registrar sua solicitação, criar um orçamento, marcar o envio manualmente e registrar a decisão no Nexo CRM. Deve recuperar os dados depois de reiniciar a API e consultar os próximos contatos.

Na evolução do produto, a validade evita tratar uma proposta vencida como se ainda estivesse vigente. Prorrogar a validade recupera uma negociação expirada sem desfazer decisões já tomadas.

## Exercício de descoberta

Use o modo de planejamento do Copilot para identificar ambiguidades, em vez de pedir um CRM completo. Separe perguntas de negócio de decisões técnicas. Confronte as respostas com o contrato do laboratório e registre as decisões na especificação.

O contrato fixa regras, camadas e referência visual para comparar entregas.
Vocês decidem a decomposição das regras, os testes e as mensagens acionáveis
dentro desses limites. Justifiquem as decisões com exemplos, em vez de copiar
o contrato para a especificação. Regras futuras são documentadas por transparência,
não como autorização para antecipá-las.

Cada etapa entrega um incremento verificável; somente a etapa 6 demonstra e
valida a jornada completa. Uma entrega com falhas permanece pendente; não avance
sem a validação correspondente.

Não implemente integrações, PDF, catálogo de serviços, autenticação ou notificações. A meta é completar uma jornada pequena, verificável e persistente.

**Demonstração final:** encontre um orçamento, registre uma decisão, localize um próximo contato e explique por que uma proposta aparece como expirada. Não apresente “a IA terminou” como evidência.