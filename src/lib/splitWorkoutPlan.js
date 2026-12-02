const WORKOUT_HEADING_RE =
  /^(?:#{1,6}\s+(?:\*\*)?|\*\*|\d+\.\s+(?:\*\*)?)(?:treino\s+[a-z0-9]+|dia\s+\d+|sess[ãa]o\s+[a-z0-9]+|(?:segunda|ter[çc]a|quarta|quinta|sexta|s[áa]bado|domingo)(?:-feira)?)\b/i;

function cleanHeading(line) {
  return line
    .replace(/^#{1,6}\s+/, '')
    .replace(/^\d+\.\s+/, '')
    .replace(/\*\*/g, '')
    .trim();
}

/**
 * Separa o Markdown da ficha em treinos (ex.: "Treino A", "Dia 1")
 * para permitir exibição em abas. Se houver menos de 2 treinos distintos,
 * retorna `splits: []` para exibir o texto completo sem abas.
 */
export function splitWorkoutPlan(markdown) {
  if (!markdown || typeof markdown !== 'string') {
    return { intro: '', splits: [] };
  }

  const lines = markdown.split(/\r?\n/);
  const markers = [];
  let inCodeBlock = false;

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      return;
    }
    if (inCodeBlock) return;

    // Ignora linhas em negrito que são apenas texto corrido longo
    if (trimmed.startsWith('**') && !trimmed.endsWith('**')) return;

    if (WORKOUT_HEADING_RE.test(trimmed)) {
      markers.push({ index, label: cleanHeading(trimmed) });
    }
  });

  if (markers.length < 2) {
    return { intro: '', splits: [] };
  }

  const intro = lines.slice(0, markers[0].index).join('\n').trim();
  const splits = markers.map((marker, idx) => {
    const end = idx + 1 < markers.length ? markers[idx + 1].index : lines.length;
    return {
      id: `treino-${idx}`,
      label: marker.label,
      content: lines.slice(marker.index, end).join('\n').trim(),
    };
  });

  return { intro, splits };
}
