import { describe, expect, it } from 'vitest';
import { GROUPS, matchTopic, TOPICS, TOPIC_BY_CODE } from '../data/catalog';
import { anchorSet, parseCode, plainText, visibleLines } from './anchors';
import { collectSteps } from './collect';
import { fold } from './text';
import { normalize } from './progress';

describe('neo trong code', () => {
  const src = [
    'int main() {',
    '    // @file-io-begin',
    '    freopen("A.INP", "r", stdin);',
    '    // @file-io-end',
    '    int lo = 0, hi = n;   // @khoi-tao',
    '    x = 1;  # @a @b',
    '    #include <x>',
    '}',
  ].join('\n');

  it('tách neo cuối dòng và ẩn khỏi văn bản', () => {
    const lines = parseCode(src);
    const k = lines.find((l) => l.anchors.includes('khoi-tao'))!;
    expect(k.text).toBe('    int lo = 0, hi = n;');
    expect(lines.find((l) => l.text.includes('x = 1'))!.anchors).toEqual(['a', 'b']);
    expect(lines.find((l) => l.text.includes('#include'))!.anchors).toEqual([]);
  });

  it('công tắc đọc tệp ẩn hoặc hiện khối file-io', () => {
    const lines = parseCode(src);
    expect(plainText(visibleLines(lines, false))).not.toContain('freopen');
    expect(plainText(visibleLines(lines, true))).toContain('freopen');
    expect(plainText(visibleLines(lines, true))).not.toContain('@file-io');
  });

  it('anchorSet gom đủ neo', () => {
    expect([...anchorSet(src)].sort()).toEqual(['a', 'b', 'khoi-tao']);
  });
});

describe('danh mục', () => {
  it('đủ 176 bài, mã không trùng', () => {
    expect(TOPICS.length).toBe(176);
    expect(TOPIC_BY_CODE.size).toBe(176);
  });

  it('số bài từng chuyên đề đúng như prompt', () => {
    const want: Record<string, number> = { A: 19, B: 17, C: 13, D: 9, E: 28, F: 24, G: 19, H: 19, I: 10, K: 12, L: 6 };
    for (const g of GROUPS) expect(TOPICS.filter((t) => t.group === g.id).length).toBe(want[g.id]);
  });

  it('nhãn ngoài IOI: cả bài hoặc một phần', () => {
    expect(TOPIC_BY_CODE.get('A8')!.outsideIOI).toBe(true);
    expect(TOPIC_BY_CODE.get('H14')!.outsideIOI).toBe('Hopcroft-Karp');
    expect(TOPIC_BY_CODE.get('H14')!.title).toBe('Hopcroft-Karp, định lý König');
    expect(TOPIC_BY_CODE.get('B6')!.outsideIOI).toBeUndefined();
  });

  it('tìm được khi gõ không dấu và gõ tiếng Anh', () => {
    expect(fold('Quy hoạch động')).toBe('quy hoach dong');
    const hits = (q: string) => TOPICS.filter((t) => matchTopic(t, q)).map((t) => t.code);
    expect(hits('cay phan doan')).toContain('F15');
    expect(hits('segment tree')).toContain('F15');
    expect(hits('dijkstra')).toEqual(['G11']);
    expect(hits('tim kiem nhi phan')).toContain('B6');
  });
});

describe('tiến độ', () => {
  it('chuẩn hóa tệp nhập, bỏ dữ liệu sai kiểu', () => {
    const p = normalize({ learned: { b6: '2026-01-01', x: 3 }, quiz: { g11: { score: 3, total: 4 }, bad: { score: 'a' } } });
    expect(p.learned).toEqual({ B6: '2026-01-01' });
    expect(p.quiz.G11.score).toBe(3);
    expect(p.quiz.BAD).toBeUndefined();
  });
});

describe('generator của 5 bài mẫu', async () => {
  const lessons = [
    await import('../lessons/b6-tim-kiem-nhi-phan/trace'),
    await import('../lessons/c6-n-quan-hau/trace'),
    await import('../lessons/e7-cai-tui-01/trace'),
    await import('../lessons/f15-cay-phan-doan/trace'),
    await import('../lessons/g11-dijkstra/trace'),
  ];
  const metas = [
    (await import('../lessons/b6-tim-kiem-nhi-phan/meta')).meta,
    (await import('../lessons/c6-n-quan-hau/meta')).meta,
    (await import('../lessons/e7-cai-tui-01/meta')).meta,
    (await import('../lessons/f15-cay-phan-doan/meta')).meta,
    (await import('../lessons/g11-dijkstra/meta')).meta,
  ];

  for (const [k, mod] of lessons.entries()) {
    const meta = metas[k];
    it(`${meta.code}: hàm solve cho đúng kết quả ví dụ của đề`, () => {
      for (const ex of meta.examples) expect(mod.solve(ex.input).trim()).toBe(ex.output.trim());
    });
    it(`${meta.code}: mọi bộ có sẵn hợp lệ và mô phỏng kết thúc`, () => {
      const core = Object.values(mod).find((v) => v && typeof v === 'object' && 'presets' in v) as { presets: { text: string }[]; parse: (t: string) => { ok: boolean }; trace: (i: unknown, o: Record<string, string>) => Generator };
      for (const p of core.presets) {
        const r = core.parse(p.text) as { ok: true; value: unknown };
        expect(r.ok).toBe(true);
        const { steps, truncated } = collectSteps(core.trace(r.value, {}) as never);
        expect(truncated).toBe(false);
        expect(steps.length).toBeGreaterThan(1);
      }
    });
  }

  it('G11: phản ví dụ trọng số âm bị phát hiện ở bước cuối', async () => {
    const { traceG11, parseG11 } = await import('../lessons/g11-dijkstra/trace');
    const r = parseG11('4 4 1\n1 2 2\n1 3 5\n3 2 -4\n2 4 1');
    if (!r.ok) throw new Error(r.error);
    const { steps } = collectSteps(traceG11(r.value));
    const last = steps[steps.length - 1];
    expect(last.state.wrong).toEqual([4]);
    expect(last.state.truth?.[4]).toBe(2);
    expect(last.state.dist[4]).toBe(3);
  });

  it('B6: nhập sai báo đúng chỗ sai', async () => {
    const { parseB6 } = await import('../lessons/b6-tim-kiem-nhi-phan/trace');
    const r = parseB6('1 5 3\n4');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toContain('a[2] = 3');
  });
});
