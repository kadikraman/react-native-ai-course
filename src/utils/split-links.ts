import { fonts } from '@/theme';

type Part = { text: string; href?: string; code?: boolean; bold?: boolean; italic?: boolean };

// Splits text into plain parts, Markdown style links, [text](href), inline
// code, `code`, bold, **text**, and italic, _text_.
export function splitLinks(text: string) {
  const parts: Part[] = [];
  let last = 0;
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|(?<!\w)_([^_]+)_(?!\w)/g;
  for (const match of text.matchAll(pattern)) {
    parts.push({ text: text.slice(last, match.index) });
    if (match[3] !== undefined) {
      parts.push({ text: match[3], code: true });
    } else if (match[4] !== undefined) {
      parts.push({ text: match[4], bold: true });
    } else if (match[5] !== undefined) {
      parts.push({ text: match[5], italic: true });
    } else {
      parts.push({ text: match[1], href: match[2] });
    }
    last = match.index + match[0].length;
  }
  parts.push({ text: text.slice(last) });
  return parts;
}

// The font for a bold or italic part, or undefined for plain text.
export function emphasisFont(part: Part) {
  if (part.bold) {
    return fonts.bodyBold;
  }
  if (part.italic) {
    return fonts.bodyItalic;
  }
  return undefined;
}
