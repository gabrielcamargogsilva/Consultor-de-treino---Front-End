import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Icon } from './ui/Icon';

const avisoComponents = {
  p: ({ children }) => <p className="leading-relaxed">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  ul: ({ children }) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-1 pl-5">{children}</ol>,
};

const sugestoesComponents = {
  p: ({ children }) => (
    <p className="mt-2 first:mt-0 max-w-[68ch] text-sm leading-relaxed text-muted">{children}</p>
  ),
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  ul: ({ children }) => (
    <ul className="mt-2 first:mt-0 max-w-[68ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-2 first:mt-0 max-w-[68ch] list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
      {children}
    </ol>
  ),
};

/** Blocos de avisos importantes (âmbar) e sugestões adicionais da ficha. */
export default function Notices({ avisos, sugestoes }) {
  const hasAvisos = Array.isArray(avisos) && avisos.length > 0;
  const hasSugestoes = Boolean(sugestoes && sugestoes.trim());

  if (!hasAvisos && !hasSugestoes) return null;

  return (
    <div className="mt-8 space-y-4">
      {hasAvisos && (
        <section
          aria-label="Avisos importantes"
          className="rounded-[16px] bg-warn-bg p-4 text-warn-ink sm:p-5"
        >
          <div className="flex items-center gap-2.5 font-semibold">
            <Icon name="alerta" className="size-5 shrink-0" />
            <h3 className="text-[15px]">Avisos importantes</h3>
          </div>
          <ul className="mt-2.5 max-w-[68ch] list-disc space-y-1.5 pl-5 text-sm">
            {avisos.map((aviso, index) => (
              <li key={index}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={avisoComponents}>
                  {aviso}
                </ReactMarkdown>
              </li>
            ))}
          </ul>
        </section>
      )}

      {hasSugestoes && (
        <section
          aria-label="Sugestões adicionais"
          className="rounded-[16px] border border-line bg-canvas p-4 sm:p-5"
        >
          <h3 className="text-[15px] font-semibold text-ink">Sugestões adicionais</h3>
          <div className="mt-1.5">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={sugestoesComponents}>
              {sugestoes.trim()}
            </ReactMarkdown>
          </div>
        </section>
      )}
    </div>
  );
}
