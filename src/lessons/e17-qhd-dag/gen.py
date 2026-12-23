# Sinh dữ liệu DAG: cạnh đi theo một thứ tự ẩn, sau đó đánh số lại. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m, hi = 200000, 200000, 3
else:
    n = rng.randint(1, 7)
    m = rng.randint(0, n * (n - 1) // 2 + 2) if n > 1 else 0
    hi = rng.choice([1, 3, 10])
# thứ tự ẩn: perm[0] = 1 đứng đầu, n đứng cuối (để thường có đường), đôi khi xáo trộn hẳn
mid = list(range(2, n))
rng.shuffle(mid)
perm = [1] + mid + ([n] if n > 1 else [])
if mode == "small" and rng.random() < 0.2:
    rng.shuffle(perm)
edges = []
if mode == "max":
    m = 400000
    # chuỗi nối liên tiếp để chắc chắn có đường từ 1 tới n
    for i in range(n - 1):
        edges.append((perm[i], perm[i + 1], rng.randint(1, hi)))
for _ in range(m - len(edges)):
    if mode == "max":
        i = rng.randint(0, n - 2)
        j = min(n - 1, i + rng.randint(1, 3))
    else:
        i, j = sorted(rng.sample(range(n), 2))
    edges.append((perm[i], perm[j], rng.randint(1, hi)))
print(n, len(edges))
for e in edges:
    print(*e)
