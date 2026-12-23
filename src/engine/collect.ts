import type { Step } from './types';

export const STEP_LIMIT = 6000;

/** Chạy generator đến hết (hoặc đến giới hạn), trả về danh sách bước và giá trị trả về. */
export function collectSteps<S>(
  gen: Generator<Step<S>, unknown, void>,
  limit = STEP_LIMIT,
): { steps: Step<S>[]; result: unknown; truncated: boolean } {
  const steps: Step<S>[] = [];
  for (;;) {
    const r = gen.next();
    if (r.done) return { steps, result: r.value, truncated: false };
    steps.push(r.value);
    if (steps.length >= limit) return { steps, result: undefined, truncated: true };
  }
}

/** Chạy generator đến hết, bỏ qua các bước, chỉ lấy giá trị trả về. Dùng cho kiểm chứng. */
export function runToEnd<R>(gen: Generator<unknown, R, void>): R {
  for (;;) {
    const r = gen.next();
    if (r.done) return r.value;
  }
}
