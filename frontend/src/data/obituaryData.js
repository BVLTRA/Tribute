import enRaw from './obituary.en.txt?raw';
import veRaw from './obituary.ve.txt?raw';

function parseObituary(raw) {
  const blocks = raw
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.replace(/\r?\n/g, ' ').trim())
    .filter(Boolean);

  return {
    title: blocks[0] || '',
    paragraphs: blocks.slice(1),
  };
}

export const OBITUARY = {
  en: parseObituary(enRaw),
  ve: parseObituary(veRaw),
};