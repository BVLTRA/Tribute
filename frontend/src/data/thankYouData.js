import enRaw from './thankYou.en.txt?raw';
import veRaw from './thankYou.ve.txt?raw';

function parseTextFile(raw) {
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

export const THANK_YOU = {
  en: parseTextFile(enRaw),
  ve: parseTextFile(veRaw),
};