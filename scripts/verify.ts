// npm run verify: kiểm chứng mọi bài đã soạn.
//  1. Biên dịch C++ bằng g++ -std=c++17 -O2 -Wall -Wno-unused-result (cảnh báo cũng tính là lỗi), chạy Python thật.
//  2. Chạy mọi lời giải trên ví dụ của đề và 200 bộ nhỏ ngẫu nhiên, so với lời giải vét cạn (hoặc check.py).
//  3. Chạy bộ dữ liệu lớn nhất, ghi thời gian thật vào src/generated/timings.json.
//  4. So kết quả của generator TypeScript (hàm solve) với kết quả C++.
//  5. Kiểm tra mọi neo mà mô phỏng phát ra đều có trong cả tệp C++ lẫn Python.
// Tùy chọn: npm run verify -- B6 G11   (chỉ kiểm vài bài)   --tests=50   (số bộ ngẫu nhiên)
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { anchorSet } from '../src/engine/anchors';
import { collectSteps } from '../src/engine/collect';
import type { SimCore } from '../src/engine/types';
import type { LessonMeta } from '../src/lessons/types';

const ROOT = resolve(import.meta.dirname, '..');
const LESSONS = join(ROOT, 'src', 'lessons');
const OUT = join(ROOT, 'build', 'verify');
const RUN_DIR = join(OUT, 'run'); // thư mục chạy trống: không có tệp .INP nên code đọc từ stdin
const TIMINGS = join(ROOT, 'src', 'generated', 'timings.json');
const PY: [string, string[]] = process.platform === 'win32' ? ['py', ['-3', '-I']] : ['python3', ['-I']];
const SMALL_TIMEOUT = 5000;
const BIG_TIMEOUT = 10000;

const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--')).map((a) => a.toUpperCase());
const nTests = Number(args.find((a) => a.startsWith('--tests='))?.split('=')[1] ?? 200);

interface RunResult {
  out: string;
  err: string;
  code: number | null;
  ms: number;
  timedOut: boolean;
}

function run(cmd: string, argv: string[], input: string, timeout: number): Promise<RunResult> {
  return new Promise((res) => {
    const t0 = performance.now();
    const p = spawn(cmd, argv, { cwd: RUN_DIR, windowsHide: true });
    const out: Buffer[] = [];
    const err: Buffer[] = [];
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      p.kill('SIGKILL');
    }, timeout);
    p.stdout.on('data', (d: Buffer) => out.push(d));
    p.stderr.on('data', (d: Buffer) => err.push(d));
    p.on('close', (code) => {
      clearTimeout(timer);
      res({ out: Buffer.concat(out).toString('utf8'), err: Buffer.concat(err).toString('utf8'), code, ms: Math.round(performance.now() - t0), timedOut });
    });
    p.stdin.on('error', () => undefined);
    p.stdin.end(input);
  });
}

async function pool<T, R>(items: T[], k: number, f: (x: T, i: number) => Promise<R>): Promise<R[]> {
  const res: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(k, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        res[i] = await f(items[i], i);
      }
    }),
  );
  return res;
}

const norm = (s: string) =>
  s
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '');

interface Solution {
  name: string;
  kind: 'cpp' | 'py';
  cmd: string;
  argv: string[];
}

interface Report {
  code: string;
  compile: string;
  examples: string;
  random: string;
  ts: string;
  anchors: string;
  timing: string;
  ok: boolean;
  problems: string[];
}

async function verifyLesson(dir: string): Promise<Report> {
  const path = join(LESSONS, dir);
  const { meta } = (await import(pathToFileURL(join(path, 'meta.ts')).href)) as { meta: LessonMeta };
  const traceMod = (await import(pathToFileURL(join(path, 'trace.ts')).href)) as Record<string, unknown>;
  const solveTS = traceMod.solve as (t: string) => string;
  const core = Object.values(traceMod).find((v) => v && typeof v === 'object' && 'trace' in v && 'presets' in v) as SimCore<unknown, unknown>;
  const r: Report = { code: meta.code, compile: '', examples: '', random: '', ts: '', anchors: '', timing: '', ok: true, problems: [] };
  const fail = (msg: string) => {
    r.ok = false;
    r.problems.push(msg);
  };
  const work = join(OUT, dir);
  mkdirSync(work, { recursive: true });

  // 1. Biên dịch
  const files = readdirSync(path).filter((f) => /^code.*\.(cpp|py)$/.test(f));
  const sols: Solution[] = [];
  let compileOk = true;
  for (const f of files.filter((f) => f.endsWith('.cpp'))) {
    const exe = join(work, f.replace('.cpp', process.platform === 'win32' ? '.exe' : ''));
    // -Wno-unused-result: g++ trên Linux (glibc) cảnh báo khi bỏ qua giá trị trả về của freopen; trình chấm cũng tắt cảnh báo này.
    const c = await run('g++', ['-std=c++17', '-O2', '-Wall', '-Wno-unused-result', '-o', exe, join(path, f)], '', 120000);
    if (c.code !== 0 || /warning/i.test(c.err)) {
      compileOk = false;
      fail(`${f}: biên dịch ${c.code !== 0 ? 'lỗi' : 'có cảnh báo'}\n${c.err.trim()}`);
    } else sols.push({ name: f, kind: 'cpp', cmd: exe, argv: [] });
  }
  for (const f of files.filter((f) => f.endsWith('.py'))) sols.push({ name: f, kind: 'py', cmd: PY[0], argv: [...PY[1], join(path, f)] });
  r.compile = compileOk ? `${files.length} tệp` : 'LỖI';
  const cppMain = sols.find((s) => s.name === 'code.cpp');

  const checker = existsSync(join(path, 'check.py')) ? join(path, 'check.py') : null;
  let tmpId = 0;
  const judge = async (input: string, expected: string, got: string): Promise<string | null> => {
    if (!checker) return norm(expected) === norm(got) ? null : 'khác kết quả';
    const id = tmpId++;
    const fi = join(work, `t${id}.inp`);
    const fe = join(work, `t${id}.exp`);
    const fo = join(work, `t${id}.out`);
    writeFileSync(fi, input);
    writeFileSync(fe, expected);
    writeFileSync(fo, got);
    const c = await run(PY[0], [...PY[1], checker, fi, fe, fo], '', SMALL_TIMEOUT);
    return c.code === 0 ? null : c.out.trim() || c.err.trim() || 'checker báo sai';
  };

  const runAll = async (input: string, expected: string, label: string): Promise<boolean> => {
    let ok = true;
    for (const s of sols) {
      const res = await run(s.cmd, s.argv, input, SMALL_TIMEOUT);
      if (res.timedOut || res.code !== 0) {
        ok = false;
        fail(`${label}: ${s.name} ${res.timedOut ? 'quá giờ' : `thoát mã ${res.code}`} ${res.err.trim().slice(0, 300)}\n--- input ---\n${input.slice(0, 400)}`);
        continue;
      }
      const why = await judge(input, expected, res.out);
      if (why) {
        ok = false;
        fail(`${label}: ${s.name} sai (${why})\n--- input ---\n${input.slice(0, 400)}\n--- mong đợi ---\n${expected.slice(0, 300)}\n--- nhận ---\n${res.out.slice(0, 300)}`);
      }
    }
    return ok;
  };

  // 2a. Ví dụ trong đề
  let exOk = 0;
  for (const [i, ex] of meta.examples.entries()) if (await runAll(ex.input, ex.output, `Ví dụ ${i + 1}`)) exOk++;
  r.examples = `${exOk}/${meta.examples.length}`;

  // 2b. Bộ nhỏ ngẫu nhiên so với vét cạn; 4. TypeScript so với C++
  const seeds = Array.from({ length: nTests }, (_, i) => i + 1);
  let tsOk = 0;
  let tsTotal = 0;
  const results = await pool(seeds, Math.max(2, cpus().length - 1), async (seed) => {
    const g = await run(PY[0], [...PY[1], join(path, 'gen.py'), String(seed), 'small'], '', SMALL_TIMEOUT);
    const input = g.out;
    const b = await run(PY[0], [...PY[1], join(path, 'brute.py')], input, SMALL_TIMEOUT);
    if (b.code !== 0) {
      fail(`Seed ${seed}: brute.py lỗi ${b.err.trim()}`);
      return false;
    }
    const ok = await runAll(input, b.out, `Seed ${seed}`);
    if (cppMain) {
      tsTotal++;
      const c = await run(cppMain.cmd, [], input, SMALL_TIMEOUT);
      let tsOut = '';
      try {
        tsOut = solveTS(input);
      } catch (e) {
        tsOut = `LỖI: ${(e as Error).message}`;
      }
      if (norm(tsOut) === norm(c.out)) tsOk++;
      else fail(`Seed ${seed}: mô phỏng TypeScript khác C++\n--- input ---\n${input.slice(0, 400)}\n--- C++ ---\n${c.out.slice(0, 300)}\n--- TS ---\n${tsOut.slice(0, 300)}`);
    }
    return ok;
  });
  r.random = `${results.filter(Boolean).length}/${nTests}`;
  // Ví dụ của đề cũng phải khớp giữa TS và đáp án
  for (const ex of meta.examples) {
    tsTotal++;
    try {
      const why = await judge(ex.input, ex.output, solveTS(ex.input));
      if (!why) tsOk++;
      else fail(`TypeScript sai ở ví dụ của đề: ${why}`);
    } catch (e) {
      fail(`TypeScript lỗi ở ví dụ: ${(e as Error).message}`);
    }
  }
  r.ts = `${tsOk}/${tsTotal}`;

  // 5. Neo
  const cppA = anchorSet(readFileSync(join(path, 'code.cpp'), 'utf8'));
  const pyA = anchorSet(readFileSync(join(path, 'code.py'), 'utf8'));
  const onlyCpp = [...cppA].filter((a) => !pyA.has(a));
  const onlyPy = [...pyA].filter((a) => !cppA.has(a));
  if (onlyCpp.length || onlyPy.length) fail(`Bộ neo C++ và Python khác nhau. Chỉ C++: ${onlyCpp.join(', ') || '–'}; chỉ Python: ${onlyPy.join(', ') || '–'}`);
  const used = new Set<string>();
  const optionSets: Record<string, string>[] = [{}];
  for (const o of core.options ?? []) {
    const next: Record<string, string>[] = [];
    for (const base of optionSets) for (const c of o.choices) next.push({ ...base, [o.id]: c.value });
    optionSets.splice(0, optionSets.length, ...next);
  }
  const inputs = [...core.presets.map((p) => p.text), ...Array.from({ length: 20 }, () => core.random())];
  let badAsk = 0;
  for (const text of inputs) {
    const p = core.parse(text);
    if (!p.ok) {
      fail(`Dữ liệu có sẵn hoặc ngẫu nhiên không hợp lệ: ${p.error}\n${text}`);
      continue;
    }
    for (const opts of optionSets) {
      const { steps, truncated } = collectSteps(core.trace(p.value, opts));
      if (truncated) fail(`Mô phỏng vượt giới hạn bước với dữ liệu:\n${text}`);
      for (const s of steps) {
        used.add(s.anchor);
        if (s.ask && (s.ask.answer < 0 || s.ask.answer >= s.ask.options.length)) badAsk++;
      }
    }
  }
  const missing = [...used].filter((a) => !cppA.has(a) || !pyA.has(a));
  if (missing.length) fail(`Neo có trong mô phỏng nhưng thiếu trong code: ${missing.join(', ')}`);
  if (badAsk) fail(`${badAsk} câu hỏi đoán trước có chỉ số đáp án sai`);
  r.anchors = missing.length || onlyCpp.length || onlyPy.length ? 'LỖI' : `${used.size} neo`;

  // 3. Bộ lớn nhất
  const big = (await run(PY[0], [...PY[1], join(path, 'gen.py'), '0', 'max'], '', 60000)).out;
  const timing: { label: string; ms: number | null; timeout: boolean }[] = [];
  let ref: string | null = null;
  for (const s of sols) {
    const res = await run(s.cmd, s.argv, big, BIG_TIMEOUT);
    const VARIANTS: Record<string, string> = { _lib: ' dùng thư viện', _bottomup: ' không đệ quy', _naive: ' ngây thơ' };
    const vk = Object.keys(VARIANTS).find((k) => s.name.includes(k));
    const variant = vk ? VARIANTS[vk] : s.name.startsWith('code.') ? '' : ` (${s.name})`;
    const label = `${s.kind === 'cpp' ? 'C++' : 'Python'}${variant}`;
    if (res.timedOut) {
      timing.push({ label, ms: null, timeout: true });
      continue;
    }
    if (res.code !== 0) {
      fail(`Bộ lớn: ${s.name} thoát mã ${res.code} ${res.err.trim().slice(0, 300)}`);
      timing.push({ label, ms: null, timeout: false });
      continue;
    }
    timing.push({ label, ms: res.ms, timeout: false });
    if (ref === null) ref = res.out;
    else if (checker) {
      // kết quả không duy nhất: dùng kết quả đầu tiên làm "mong đợi" cho dòng giá trị
      const why = await judge(big, ref, res.out);
      if (why) fail(`Bộ lớn: ${s.name} không khớp: ${why}`);
    } else if (norm(ref) !== norm(res.out)) fail(`Bộ lớn: ${s.name} cho kết quả khác lời giải đầu tiên`);
  }
  r.timing = timing.map((t) => `${t.label} ${t.timeout ? '>10s' : t.ms === null ? 'lỗi' : `${t.ms}ms`}`).join(', ');
  const all = existsSync(TIMINGS) ? JSON.parse(readFileSync(TIMINGS, 'utf8')) : {};
  all[meta.code] = { test: meta.maxTest, runs: timing, at: new Date().toISOString().slice(0, 10), env: ENV };
  writeFileSync(TIMINGS, JSON.stringify(all, null, 2) + '\n');
  return r;
}

let ENV = '';

async function main() {
  rmSync(RUN_DIR, { recursive: true, force: true });
  mkdirSync(RUN_DIR, { recursive: true });
  const gv = (await run('g++', ['-dumpfullversion'], '', 10000)).out.trim();
  const pv = (await run(PY[0], [...PY[1], '--version'], '', 10000)).out.trim().replace('Python ', '');
  ENV = `g++ ${gv}, Python ${pv}`;
  const dirs = readdirSync(LESSONS)
    .filter((d) => statSync(join(LESSONS, d)).isDirectory() && existsSync(join(LESSONS, d, 'code.cpp')))
    .filter((d) => !only.length || only.includes(d.split('-')[0].toUpperCase()));
  const reports: Report[] = [];
  for (const d of dirs) {
    process.stdout.write(`Đang kiểm ${d}...\n`);
    reports.push(await verifyLesson(d));
  }
  const rows = [['Bài', 'Biên dịch', 'Ví dụ', 'Ngẫu nhiên', 'TS = C++', 'Neo', 'Kết quả', 'Bộ lớn nhất'], ...reports.map((r) => [r.code, r.compile, r.examples, r.random, r.ts, r.anchors, r.ok ? 'ĐẠT' : 'HỎNG', r.timing])];
  const w = rows[0].map((_, c) => Math.max(...rows.map((row) => row[c].length)));
  console.log('');
  for (const [i, row] of rows.entries()) {
    console.log(row.map((x, c) => x.padEnd(w[c])).join(' | '));
    if (i === 0) console.log(w.map((x) => '-'.repeat(x)).join('-|-'));
  }
  for (const r of reports.filter((x) => !x.ok)) {
    console.log(`\n=== ${r.code}: ${r.problems.length} vấn đề ===`);
    for (const p of r.problems.slice(0, 8)) console.log(`- ${p}\n`);
  }
  process.exitCode = reports.every((r) => r.ok) ? 0 : 1;
}

main();
