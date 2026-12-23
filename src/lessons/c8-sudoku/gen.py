# Sinh dữ liệu SUDOKU. Cách gọi: gen.py <seed> <small|max>
# small: bàn 4 × 4 (có cả bộ ngẫu nhiên có thể vô nghiệm) hoặc 9 × 9 xóa 20..45 ô.
# max: 9 × 9 xóa dần ô tới khi không xóa thêm được mà vẫn còn nghiệm duy nhất (đề tối giản, khó).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def solved(n):
    b = 2 if n == 4 else 3
    base = [[(b * (r % b) + r // b + c) % n + 1 for c in range(n)] for r in range(n)]
    bands = rng.sample(range(b), b)
    rows = [bb * b + x for bb in bands for x in rng.sample(range(b), b)]
    stacks = rng.sample(range(b), b)
    cols = [bb * b + x for bb in stacks for x in rng.sample(range(b), b)]
    digits = [0] + rng.sample(range(1, n + 1), n)
    return [[digits[base[r][c]] for c in cols] for r in rows]


def count_solutions(g, n, limit=2):
    b = 2 if n == 4 else 3
    g = [row[:] for row in g]
    found = [0]

    def ok(r, c, v):
        if v in g[r] or any(g[i][c] == v for i in range(n)):
            return False
        r0, c0 = r - r % b, c - c % b
        return all(g[i][j] != v for i in range(r0, r0 + b) for j in range(c0, c0 + b))

    def go():
        best = None
        for r in range(n):
            for c in range(n):
                if g[r][c] == 0:
                    cand = [v for v in range(1, n + 1) if ok(r, c, v)]
                    if best is None or len(cand) < len(best[2]):
                        best = (r, c, cand)
        if best is None:
            found[0] += 1
            return
        r, c, cand = best
        for v in cand:
            g[r][c] = v
            go()
            g[r][c] = 0
            if found[0] >= limit:
                return

    go()
    return found[0]


def show(g):
    n = len(g)
    print(n)
    print("\n".join(" ".join(map(str, row)) for row in g))


if mode == "max":
    g = solved(9)
    cells = [(r, c) for r in range(9) for c in range(9)]
    rng.shuffle(cells)
    for r, c in cells:
        v = g[r][c]
        g[r][c] = 0
        if count_solutions(g, 9) != 1:
            g[r][c] = v
    show(g)
elif rng.random() < 0.5:
    n = 4
    if rng.random() < 0.3:
        g = [[0] * 4 for _ in range(4)]
        for _ in range(rng.randint(2, 6)):
            g[rng.randrange(4)][rng.randrange(4)] = rng.randint(1, 4)
    else:
        g = solved(4)
        for _ in range(rng.randint(4, 16)):
            g[rng.randrange(4)][rng.randrange(4)] = 0
    show(g)
else:
    g = solved(9)
    for _ in range(rng.randint(20, 45)):
        g[rng.randrange(9)][rng.randrange(9)] = 0
    if rng.random() < 0.15:
        r, c = rng.randrange(9), rng.randrange(9)
        g[r][c] = g[r][(c + 1) % 9] or 1  # có thể tạo trùng trong hàng
    show(g)
