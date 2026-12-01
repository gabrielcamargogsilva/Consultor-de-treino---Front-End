import { Button } from './ui/Button';
import { Icon } from './ui/Icon';

/** Estados da folha na coluna direita antes da ficha existir: vazio, carregando ou erro. */
export default function SheetStates({ status, onRetry }) {
  if (status === 'loading') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="overflow-hidden rounded-sheet border border-line bg-surface shadow-sheet"
      >
        <div className="h-1.5 bg-accent" aria-hidden="true" />
        <div className="border-b border-line p-5 sm:p-8">
          <p className="text-sm font-medium text-muted">Montando sua ficha de treino…</p>
          <div className="mt-4 space-y-3" aria-hidden="true">
            <div className="skeleton h-9 w-2/3 rounded-control" />
            <div className="flex flex-wrap gap-2">
              <div className="skeleton h-7 w-28 rounded-full" />
              <div className="skeleton h-7 w-24 rounded-full" />
              <div className="skeleton h-7 w-32 rounded-full" />
            </div>
          </div>
        </div>
        <div className="space-y-4 p-5 sm:p-8" aria-hidden="true">
          <div className="skeleton h-6 w-48 rounded-control" />
          <div className="skeleton h-4 w-full rounded-full" />
          <div className="skeleton h-4 w-11/12 rounded-full" />
          <div className="skeleton h-4 w-4/5 rounded-full" />
          <div className="mt-6 grid gap-2.5 pt-2">
            <div className="skeleton h-12 w-full rounded-control" />
            <div className="skeleton h-12 w-full rounded-control" />
            <div className="skeleton h-12 w-full rounded-control" />
          </div>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div
        role="alert"
        className="overflow-hidden rounded-sheet border border-line bg-surface p-6 shadow-sheet sm:p-8"
      >
        <span
          aria-hidden="true"
          className="inline-flex size-11 items-center justify-center rounded-full bg-danger-bg text-danger"
        >
          <Icon name="alerta" className="size-6" />
        </span>
        <h3 className="display mt-4 text-2xl text-ink">
          Não foi possível gerar sua ficha.
        </h3>
        <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted">
          O servidor pode estar ocupado ou sua conexão caiu. Tente de novo.
        </p>
        <Button variant="secondary" className="mt-6" onClick={onRetry}>
          Tentar de novo
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-sheet border border-dashed border-muted/40 p-6 sm:p-10">
      <p className="display text-2xl text-muted">Sua ficha aparece aqui</p>
      <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-muted">
        Escolha objetivo, nível e equipamentos ao lado para montar seu treino personalizado.
      </p>
      <div className="mt-7 space-y-3" aria-hidden="true">
        <div className="h-3.5 w-3/4 rounded-full bg-line/70" />
        <div className="h-3.5 w-full rounded-full bg-line/70" />
        <div className="h-3.5 w-5/6 rounded-full bg-line/70" />
      </div>
    </div>
  );
}
