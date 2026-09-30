import {
  Alert, AppShell, Button, DataItem, DataList, EmptyState, Field, Grid,
  Money, Panel, SelectInput, StatusBadge, TextArea, TextInput, type QuoteStatus
} from './index.js';

const statuses: QuoteStatus[] = ['draft', 'sent', 'approved', 'rejected', 'expired'];

export function UiReference() {
  return (
    <AppShell>
      <Panel title="Referência de componentes" actions={<a className="ui-link" href="/">Voltar à aplicação inicial</a>}>
        <p>Prévia do design compartilhado. Dados fictícios e controles de demonstração, sem gravação ou ações comerciais. Implemente somente a etapa liberada na issue.</p>
      </Panel>
      <Grid split>
        <Panel title="Formulário de referência">
          <Field label="Nome do cliente" hint="Exemplo somente leitura.">
            {props => <TextInput {...props} defaultValue="Ana · Oficina Horizonte" readOnly />}
          </Field>
          <Field label="Email" hint="Exemplo de campo inválido, somente leitura." error="Inclua o domínio, como ana@example.test.">
            {props => <TextInput {...props} defaultValue="ana" readOnly />}
          </Field>
          <Field label="Cliente">
            {props => <SelectInput {...props} disabled><option>Ana · Oficina Horizonte</option></SelectInput>}
          </Field>
          <Field label="Descrição do serviço">
            {props => <TextArea {...props} defaultValue="Manutenção da sala comercial, com inspeção das instalações e registro dos reparos necessários." readOnly />}
          </Field>
          <Button disabled>Cadastrar cliente (exemplo)</Button>
        </Panel>
        <Panel title="Lista de referência">
          <DataList label="Clientes fictícios">
            <DataItem
              title="Ana · Oficina Horizonte"
              detail="Manutenção da sala comercial"
              meta="equipe.atendimento.comercial.oficina.horizonte@example.test"
            />
            <DataItem
              title="Formatação de valores"
              detail={<Money cents={125050} />}
              meta={<>Limite inteiro seguro: <Money cents={Number.MAX_SAFE_INTEGER} /></>}
            />
          </DataList>
          <h3>Situações com rótulo textual</h3>
          <div className="ui-actions">
            {statuses.map(status => <StatusBadge key={status} status={status} />)}
          </div>
          <EmptyState title="Exemplo de lista vazia" hint="Explique o próximo passo ao participante, sem indicar uma ação que ainda não existe." />
        </Panel>
      </Grid>
      <Panel title="Feedback e ações">
        <Alert>Exemplo de falha: não foi possível salvar. Preserve os campos e permita tentar novamente na implementação.</Alert>
        <Alert kind="info">Exemplo de carregamento: buscando os registros.</Alert>
        <Alert kind="success">Exemplo visual de confirmação. Esta prévia não salva registros.</Alert>
        <div className="ui-actions">
          <Button variant="secondary" disabled>Salvar alterações (exemplo)</Button>
          <Button variant="danger" disabled>Recusar (exemplo)</Button>
          <Button busy>Salvando (exemplo)</Button>
        </div>
      </Panel>
    </AppShell>
  );
}
