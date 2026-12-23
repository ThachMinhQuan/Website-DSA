# Sinh dữ liệu DINHNUI. Cách gọi: gen.py <seed> <small|max>
# Dãy tăng ngặt tới đỉnh rồi giảm ngặt; đỉnh có lúc ở đầu, ở cuối, có lúc n = 1, 2.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
n = 200000 if mode == "max" else rng.randint(1, 16)
r = rng.random()
p = 1 if r < 0.15 else n if r < 0.3 else rng.randint(1, n)
step = 1000 if mode == "max" else rng.choice([1, 3, 10, 1000])
top = 10**9
a = [0] * (n + 1)
a[p] = rng.randint(top // 2, top)
for i in range(p - 1, 0, -1):
    a[i] = a[i + 1] - rng.randint(1, step)
for i in range(p + 1, n + 1):
    a[i] = a[i - 1] - rng.randint(1, step)
low = min(a[1:])
if low < 1:  # đẩy cả dãy lên để mọi độ cao ≥ 1
    a = [0] + [x - low + 1 for x in a[1:]]
print(n)
print(" ".join(map(str, a[1:])))
