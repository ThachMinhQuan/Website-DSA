import Prism from 'prismjs';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-python';

export type Lang = 'cpp' | 'python';

/** Tô màu một dòng. Code mẫu không dùng chú thích nhiều dòng nên tô theo từng dòng là đủ. */
export function highlightLine(text: string, lang: Lang): string {
  const grammar = Prism.languages[lang];
  if (!grammar) return text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
  return Prism.highlight(text, grammar, lang);
}
