import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { EQUIPAMENTOS, NIVEIS, OBJETIVOS } from '../data/options';
import { usePdfDownload } from '../hooks/usePdfDownload';
import { cn } from '../lib/cn';
import { getMotionDuration } from '../lib/motion';
import { splitWorkoutPlan } from '../lib/splitWorkoutPlan';
import Notices from './Notices';
import PlanMarkdown from './PlanMarkdown';
import { Button } from './ui/Button';
import { Icon } from './ui/Icon';

const findLabel = (list, value) => list.find((item) => item.value === value)?.label ?? value;

/** Cartão da ficha de treino gerada com cabeçalho, abas por treino, PDF e Markdown. */
export default function WorkoutResult({ plan, values, onReset }) {
  const { status: pdfStatus, save } = usePdfDownload(plan);
  const baseId = useId();
  const tabRefs = useRef([]);
  const articleRef = useRef(null);
  const markdownRef = useRef(null);
  const resetStarted = useRef(false);
  const previousTabId = useRef(null);

  const { intro, splits } = useMemo(
    () => splitWorkoutPlan(plan.plano_markdown),
    [plan.plano_markdown],
  );

  const hasTabs = splits.length >= 2;
  const tabs = useMemo(
    () =>
      hasTabs
        ? [
            ...splits.map((split, index) => ({
              ...split,
              label: `Treino ${String.fromCharCode(65 + index)}`,
            })),
            { id: 'all', label: 'Ver todos', content: plan.plano_markdown },
          ]
        : [],
    [hasTabs, splits, plan.plano_markdown],
  );

  const [activeTabId, setActiveTabId] = useState(() => (hasTabs ? splits[0].id : 'all'));

  useEffect(() => {
    setActiveTabId(hasTabs ? splits[0].id : 'all');
  }, [plan, hasTabs, splits]);

  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];
  const markdownToRender = hasTabs ? activeTab.content : plan.plano_markdown;

  useLayoutEffect(() => {
    const article = articleRef.current;
    const exercises = markdownRef.current?.querySelectorAll('.workout-exercise');
    const duration = getMotionDuration(0.7);

    if (!duration) {
      gsap.set(article, { clearProps: 'clipPath' });
      if (exercises?.length) {
        gsap.set(exercises, { clearProps: 'opacity,visibility,transform' });
      }
      return undefined;
    }

    const timeline = gsap.timeline();
    timeline.fromTo(
      article,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration,
        ease: 'power2.out',
        onComplete: () => gsap.set(article, { clearProps: 'clipPath' }),
      },
    );
    if (exercises?.length) {
      timeline.fromTo(
        exercises,
        { autoAlpha: 0, y: 8 },
        {
          autoAlpha: 1,
          y: 0,
          duration: getMotionDuration(0.25),
          stagger: getMotionDuration(0.06),
          ease: 'power1.out',
          clearProps: 'opacity,visibility,transform',
        },
        '-=0.2',
      );
    }

    return () => timeline.kill();
  }, []);

  useLayoutEffect(() => {
    if (previousTabId.current === null) {
      previousTabId.current = activeTabId;
      return;
    }
    if (previousTabId.current === activeTabId) return;

    previousTabId.current = activeTabId;
    gsap.fromTo(
      markdownRef.current,
      { opacity: 0.4 },
      {
        opacity: 1,
        duration: getMotionDuration(0.25),
        ease: 'power1.out',
        clearProps: 'opacity',
      },
    );
  }, [activeTabId]);

  const handleReset = () => {
    if (resetStarted.current) return;
    resetStarted.current = true;

    const duration = getMotionDuration(0.25);
    if (!duration) {
      onReset();
      return;
    }

    gsap.to(articleRef.current, {
      autoAlpha: 0,
      y: -8,
      duration,
      ease: 'power1.in',
      onComplete: onReset,
    });
  };

  const handleTabKeyDown = (e, index) => {
    if (!tabs.length) return;
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTabId(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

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
      ref={articleRef}
      aria-labelledby="ficha-gerada-titulo"
      className="overflow-hidden rounded-sheet border border-line bg-surface shadow-sheet"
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
                onClick={handleReset}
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
        {hasTabs && (
          <div className="mb-6">
            {intro && activeTabId !== 'all' && (
              <div className="mb-5 border-b border-line pb-5">
                <PlanMarkdown markdown={intro} />
              </div>
            )}

            <div
              role="tablist"
              aria-label="Treinos da ficha"
              className="flex flex-wrap gap-2"
            >
              {tabs.map((tab, index) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTabId(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={cn(
                      'inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 py-2 text-left text-sm font-semibold transition-colors duration-150',
                      isSelected
                        ? 'bg-accent text-on-accent'
                        : 'border border-line bg-canvas text-ink hover:border-ink/40',
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          role={hasTabs ? 'tabpanel' : undefined}
          id={hasTabs ? `${baseId}-panel` : undefined}
          aria-labelledby={hasTabs ? `${baseId}-tab-${activeTab.id}` : undefined}
          tabIndex={hasTabs ? 0 : undefined}
        >
          <div ref={markdownRef}>
            <PlanMarkdown markdown={markdownToRender} />
          </div>
        </div>

        <Notices
          avisos={plan.avisos_importantes}
          sugestoes={plan.sugestoes_adicionais}
        />
      </div>
    </article>
  );
}
