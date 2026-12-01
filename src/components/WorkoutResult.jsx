import { EQUIPAMENTOS, NIVEIS, OBJETIVOS } from '../data/options';
import { usePdfDownload } from '../hooks/usePdfDownload';
import Notices from './Notices';
import PlanMarkdown from './PlanMarkdown';
import { Button } from './ui/Button';
import { Icon } from './ui/Icon';

const findLabel = (list, value) => list.find((item) => item.value === value)?.label ?? value;

/** Cartão da ficha de treino gerada com cabeçalho, ações de PDF/reset e Markdown. */
export default function WorkoutResult({ plan, values, onReset }) {
  const { status: pdfStatus, save } = usePdfDownload(plan);

  const chips = [
    values?.objetivo && findLabel(OBJETIVOS, values.objetivo),
    values?.nivel && findLabel(NIVEIS, values.nivel),
    values?.acesso_equipamentos && findLabel(EQUIPAMENTOS, values.acesso_equipamentos),
  ].filter(Boolean);

  const pdfLabel =
    pdfStatus === 'saving'
      ? 'Salvando PDF…'
      : pdfStatus === 'saved'
        ? 'PDF salvo'
        : 'Salvar em PDF';

  return (
    <article
      aria-labelledby="ficha-gerada-titulo"
      className="sheet-in overflow-hidden rounded-sheet border border-line bg-surface shadow-sheet"
    >
      <div className="h-1.5 bg-accent" aria-hidden="true" />

      <div className="border-b border-line p-5 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2
              id="ficha-gerada-titulo"
              className="display text-[32px] text-ink lg:text-[48px]"
            >
              Sua ficha de treino
            </h2>
            {chips.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-line bg-canvas px-3 py-1 text-[13px] font-medium text-ink"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Button
                variant="secondary"
                onClick={onReset}
                className="w-full px-3 sm:w-auto sm:px-6"
              >
                Montar nova ficha
              </Button>
              <Button
                variant="primary"
                loading={pdfStatus === 'saving'}
                onClick={save}
                className="w-full px-3 sm:w-auto sm:px-6"
              >
                {pdfStatus === 'saved' && <Icon name="check" className="size-4" />}
                {pdfLabel}
              </Button>
            </div>

            {pdfStatus === 'saved' && (
              <p role="status" className="mt-2 text-xs font-medium text-muted sm:text-right">
                Download do PDF iniciado.
              </p>
            )}
            {pdfStatus === 'error' && (
              <p role="alert" className="mt-2 text-xs font-medium text-danger sm:text-right">
                Não foi possível baixar o PDF. Tente de novo.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8">
        <PlanMarkdown markdown={plan.plano_markdown} />
        <Notices
          avisos={plan.avisos_importantes}
          sugestoes={plan.sugestoes_adicionais}
        />
      </div>
    </article>
  );
}
