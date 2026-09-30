import { Alert, AppShell, Button, Panel } from '../ui/index.js';
import { useHealth } from '../features/health/useHealth.js';

export function App() {
  const health = useHealth();
  return (
    <AppShell>
      <Panel title="Seu ponto de partida">
        {health.kind === 'error' ? (
          <>
            <Alert kind="error">{health.message}</Alert>
            <div className="ui-actions">
              <Button variant="secondary" onClick={health.retry}>Tentar novamente</Button>
            </div>
          </>
        ) : (
          <Alert kind={health.kind === 'ready' ? 'success' : 'info'}>{health.message}</Alert>
        )}
        <p>Esta é a aplicação inicial do Nexo CRM. A próxima ação está na issue do exercício: siga as fases SDD e componha as telas com os componentes de <code>frontend/src/ui</code>.</p>
        <a className="ui-link" href="/?preview=ui">Consultar a referência de componentes</a>
      </Panel>
    </AppShell>
  );
}
