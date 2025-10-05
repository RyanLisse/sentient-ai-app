const lineBreakPattern = /\n{2,}/g;

export const toMarkdown = (script: string): string => {
  if (!script) {
    return "";
  }

  const trimmed = script.trim();
  const normalized = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");

  const paragraphs = normalized.replace(lineBreakPattern, "\n\n");

  return emphasiseBreathwork(paragraphs);
};

const emphasiseBreathwork = (content: string) =>
  content.replace(
    /(inhale|exhale|breathe( in| out)?|breathwork)/gi,
    (match) => `**${capitalise(match)}**`,
  );

const capitalise = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export const toChipLabel = (value: string) => value.replace(/_/g, " ");
