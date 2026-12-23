# Đối chiếu cho BOCSOI: không dùng định lý Sprague-Grundy. Tính thẳng Grundy của cả ván
# (bộ mọi đống) theo định nghĩa: mex của Grundy mọi trạng thái đi tới được bằng một nước.
import sys
from functools import lru_cache

data = sys.stdin.read().split()
k = int(data[0])
S = [int(v) for v in data[1:1 + k]]
pos = 1 + k
T = int(data[pos])
pos += 1


@lru_cache(maxsize=None)
def g(state):
    reach = set()
    for i, a in enumerate(state):
        moves = S if k > 0 else range(1, a + 1)
        for s in moves:
            if s <= a:
                nxt = list(state)
                nxt[i] = a - s
                reach.add(g(tuple(sorted(nxt))))
    m = 0
    while m in reach:
        m += 1
    return m


out = []
for _ in range(T):
    m = int(data[pos])
    heaps = tuple(sorted(int(v) for v in data[pos + 1:pos + 1 + m]))
    pos += 1 + m
    X = g(heaps)
    out.append(f"AN {X}" if X else "BINH 0")
print("\n".join(out))
