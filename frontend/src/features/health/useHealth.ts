import { useEffect, useState } from 'react';

export type Health =
  | { kind: 'loading'; message: string }
  | { kind: 'ready'; message: string }
  | { kind: 'error'; message: string };

const loading: Health = { kind: 'loading', message: 'Verificando API e banco de dados…' };
const healthTimeoutMs = 10_000;

export function useHealth(): Health & { retry: () => void } {
  const [health, setHealth] = useState<Health>(loading);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setHealth({
        kind: 'error',
        message: 'A API não respondeu. Confira se a API está em execução e tente novamente.'
      });
      controller.abort();
    }, healthTimeoutMs);
    fetch('/api/health', { signal: controller.signal })
      .then(async response => {
        if (controller.signal.aborted) return;
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const body: unknown = await response.json();
        if (body === null || typeof body !== 'object' || !('status' in body) || body.status !== 'ok') {
          throw new Error('Resposta de saúde inválida');
        }
        if (controller.signal.aborted) return;
        setHealth({ kind: 'ready', message: 'Ambiente pronto: API e SQLite disponíveis.' });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          const reason = error instanceof SyntaxError
            ? 'Resposta JSON inválida'
            : error instanceof Error ? error.message : String(error);
          setHealth({
            kind: 'error',
            message: `Falha ao acessar API: ${reason}. Confira o terminal da API e tente novamente.`
          });
        }
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);
  return {
    ...health,
    retry: () => {
      setHealth(loading);
      setAttempt(value => value + 1);
    }
  };
}
