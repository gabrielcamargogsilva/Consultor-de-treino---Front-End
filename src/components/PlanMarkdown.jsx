import { Children, isValidElement } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const SPLIT_RE = /\s+[—–-]\s+|:\s+/;

function extractText(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (isValidElement(node)) return extractText(node.props?.children);
  return '';
}

function splitExerciseText(text) {
  const clean = text.trim();
  const match = SPLIT_RE.exec(clean);
  if (!match) return { title: clean, details: null };

  const title = clean.slice(0, match.index).trim();
  const details = clean.slice(match.index + match[0].length).trim();
  return { title: title || clean, details: details || null };
}

function ExerciseCard({ index, title, details, fallback }) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <li className="workout-exercise flex items-center justify-between gap-4 rounded-control border border-line bg-canvas/50 px-4 py-3.5 sm:px-5 sm:py-4">
      <div className="min-w-0">
        <p className="text-[15px] font-semibold text-ink sm:text-base">
          {title || fallback}
        </p>
        {details && (
          <p className="mt-1 text-[13px] text-muted tabular-nums sm:text-sm">
            {details}
          </p>
        )}
      </div>
      <span
        aria-hidden="true"
        className="shrink-0 text-sm font-medium text-muted tabular-nums"
      >
        {number}
      </span>
    </li>
  );
}

function ExerciseList({ children }) {
  const items = Children.toArray(children).filter(isValidElement);

  return (
    <ol className="mt-4 space-y-2.5">
      {items.map((item, index) => {
        const text = extractText(item.props?.children);
        const { title, details } = splitExerciseText(text);
        return (
          <ExerciseCard
            key={item.key ?? index}
            index={index}
            title={title}
            details={details}
            fallback={item.props?.children}
          />
        );
      })}
    </ol>
  );
}

function ExerciseTableBody({ children }) {
  const rows = Children.toArray(children).filter(isValidElement);

  return (
    <tbody className="block space-y-2.5">
      {rows.map((row, index) => {
        const cells = Children.toArray(row.props?.children).filter(isValidElement);
        const cellTexts = cells.map((cell) => extractText(cell.props?.children).trim()).filter(Boolean);
        const [title = '', ...rest] = cellTexts;
        const details = rest.length > 0 ? rest.join(' · ') : null;
        const number = String(index + 1).padStart(2, '0');

        return (
          <tr
            key={row.key ?? index}
            className="workout-exercise flex items-center justify-between gap-4 rounded-control border border-line bg-canvas/50 px-4 py-3.5 sm:px-5 sm:py-4"
          >
            <td className="block min-w-0 p-0">
              <p className="text-[15px] font-semibold text-ink sm:text-base">{title}</p>
              {details && (
                <p className="mt-1 text-[13px] text-muted tabular-nums sm:text-sm">
                  {details}
                </p>
              )}
            </td>
            <td
              aria-hidden="true"
              className="block shrink-0 p-0 text-sm font-medium text-muted tabular-nums"
            >
              {number}
            </td>
          </tr>
        );
      })}
    </tbody>
  );
}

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
    <h5 className="display mt-5 first:mt-0 text-[17px] text-ink lg:text-[20px]">
      {children}
    </h5>
  ),
  p: ({ children }) => (
    <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink/90">
      {children}
    </p>
  ),
  ul: ({ children }) => <ExerciseList>{children}</ExerciseList>,
  ol: ({ children }) => <ExerciseList>{children}</ExerciseList>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  hr: () => <hr className="my-6 border-line" />,
  blockquote: ({ children }) => (
    <blockquote className="mt-4 border-l-2 border-accent pl-4 text-[15px] text-muted">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="mt-4">
      <table className="block w-full border-collapse text-left">{children}</table>
    </div>
  ),
  thead: () => null,
  tbody: ({ children }) => <ExerciseTableBody>{children}</ExerciseTableBody>,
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
