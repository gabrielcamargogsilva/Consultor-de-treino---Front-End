import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const components = {
  h1: ({ children }) => (
    <h3 className="display mt-8 first:mt-0 text-[26px] text-ink lg:text-[30px]">
      {children}
    </h3>
  ),
  h2: ({ children }) => (
    <h3 className="display mt-8 first:mt-0 text-[24px] text-ink lg:text-[30px]">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 className="display mt-6 first:mt-0 text-[19px] text-ink lg:text-[22px]">
      {children}
    </h4>
  ),
  h4: ({ children }) => (
    <h5 className="mt-4 text-base font-semibold text-ink">{children}</h5>
  ),
  p: ({ children }) => (
    <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink/90">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mt-3 max-w-[68ch] list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-3 max-w-[68ch] list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90 tabular-nums">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="workout-exercise pl-1">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  hr: () => <hr className="my-6 border-line" />,
  blockquote: ({ children }) => (
    <blockquote className="mt-4 border-l-2 border-accent pl-4 text-[15px] text-muted">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="mt-4 sm:overflow-hidden sm:rounded-control sm:border sm:border-line">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="hidden bg-canvas text-[13px] font-semibold text-muted sm:table-header-group">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="block space-y-2.5 sm:table-row-group sm:space-y-0 sm:divide-y sm:divide-line">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="workout-exercise block rounded-control border border-line bg-canvas p-3.5 sm:table-row sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="border-b border-line px-4 py-2.5 font-semibold">{children}</th>
  ),
  td: ({ children }) => (
    <td className="block py-0.5 text-[13px] text-muted tabular-nums first:mb-1 first:text-[15px] first:font-semibold first:text-ink sm:table-cell sm:px-4 sm:py-3 sm:text-sm sm:text-ink/90 sm:first:mb-0 sm:first:text-sm sm:first:font-medium">
      {children}
    </td>
  ),
};

/** Renderiza o plano em Markdown com componentes React seguros (sem innerHTML). */
export default function PlanMarkdown({ markdown }) {
  return (
    <div className="min-w-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
