export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function generateToc(content: string): TocItem[] {
  const headings = content.match(/^(#{2,4})\s+(.+)$/gm) || [];
  return headings.map((heading) => {
    const level = heading.match(/^#+/)?.[0].length || 2;
    const text = heading.replace(/^#+\s+/, '');
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
    return { id, text, level };
  });
}

export function injectTocAnchors(content: string): string {
  return content.replace(/^(#{2,4})\s+(.+)$/gm, (match, hashes, text) => {
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
    return `${hashes} <a id="${id}" class="anchor" href="#${id}"></a>${text}`;
  });
}