import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="ui-shell-header">
        <div className="ui-shell-bar">
          <h1 className="ui-shell-brand">Nexo CRM</h1>
          <span className="ui-shell-tagline">Do primeiro contato ao negócio fechado</span>
        </div>
      </header>
      <main className="ui-shell-main">{children}</main>
    </>
  );
}

export function Grid({ split = false, children }: { split?: boolean; children: ReactNode }) {
  return <div className={split ? 'ui-grid ui-grid--split' : 'ui-grid'}>{children}</div>;
}

interface PanelProps {
  title: string;
  as?: 'section' | 'article';
  actions?: ReactNode;
  children: ReactNode;
  ariaLabel?: string;
}

export function Panel({ title, as: Tag = 'section', actions, children, ariaLabel }: PanelProps) {
  const headingId = useId();
  return (
    <Tag className="ui-panel" aria-label={ariaLabel} aria-labelledby={ariaLabel ? undefined : headingId}>
      <div className="ui-panel-head">
        <h2 id={headingId}>{title}</h2>
        {actions}
      </div>
      {children}
    </Tag>
  );
}

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'secondary' | 'danger';
  busy?: boolean;
};

export function Button({ variant = 'primary', busy = false, disabled, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button {...rest} type={type} className={`ui-button ui-button--${variant}`} disabled={disabled || busy} aria-busy={busy}>
      {children}
    </button>
  );
}

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  children: (props: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean }) => ReactNode;
}

// The label wraps nothing: it is bound by htmlFor so getByLabel matches the visible text exactly.
export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className="ui-field">
      <label className="ui-field-label" htmlFor={id}>{label}</label>
      {children({ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined })}
      {hint && <span id={`${id}-hint`} className="ui-field-hint">{hint}</span>}
      {error && <span id={`${id}-error`} className="ui-field-error">{error}</span>}
    </div>
  );
}

export const TextInput = (props: ComponentPropsWithoutRef<'input'>) => <input {...props} className="ui-input" />;
export const SelectInput = (props: ComponentPropsWithoutRef<'select'>) => <select {...props} className="ui-input" />;
export const TextArea = (props: ComponentPropsWithoutRef<'textarea'>) => <textarea {...props} className="ui-input" />;

export function DataList({ children, label }: { children: ReactNode; label: string }) {
  return <ul className="ui-list" aria-label={label}>{children}</ul>;
}

export function DataItem({ title, detail, meta }: { title: ReactNode; detail?: ReactNode; meta?: ReactNode }) {
  return (
    <li className="ui-item">
      <span className="ui-item-title">{title}</span>
      {detail && <span>{detail}</span>}
      {meta && <span className="ui-item-meta">{meta}</span>}
    </li>
  );
}

export type QuoteStatus = 'draft' | 'sent' | 'approved' | 'rejected' | 'expired';

const statusView: Record<QuoteStatus, { label: string; tone: string }> = {
  draft: { label: 'Rascunho', tone: 'neutral' },
  sent: { label: 'Enviado', tone: 'info' },
  approved: { label: 'Aprovado', tone: 'success' },
  rejected: { label: 'Recusado', tone: 'danger' },
  expired: { label: 'Expirado', tone: 'warning' }
};

export function StatusBadge({ status }: { status: QuoteStatus }) {
  const { label, tone } = statusView[status];
  return <span className={`ui-badge ui-badge--${tone}`}>{label}</span>;
}

export function Alert({ kind = 'error', children }: { kind?: 'error' | 'info' | 'success'; children: ReactNode }) {
  return (
    <div className={`ui-alert ui-alert--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="ui-empty">
      <strong>{title}</strong>
      {hint && <span>{hint}</span>}
    </div>
  );
}

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatMoney(cents: number): string {
  if (!Number.isSafeInteger(cents)) throw new Error('Valor em centavos deve ser um inteiro seguro.');
  const amount = BigInt(cents);
  const units = amount / 100n;
  const remainder = amount % 100n;
  const fraction = (remainder < 0n ? -remainder : remainder).toString().padStart(2, '0');
  const negative = cents < 0 || Object.is(cents, -0);
  return brl.formatToParts(negative && units === 0n ? -0 : units)
    .map(part => part.type === 'fraction' ? fraction : part.value).join('');
}

export function Money({ cents }: { cents: number }) {
  return <span>{formatMoney(cents)}</span>;
}
