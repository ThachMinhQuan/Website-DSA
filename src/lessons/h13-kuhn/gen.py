# Sinh dữ liệu GHEPVIEC. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n, k ≤ 7, cạnh ngẫu nhiên không lặp. Bộ max: n = k = 500, m = 5000, dạng "bậc thang"
# (bạn i làm được các việc gần i) cộng cạnh ngẫu nhiên, buộc nhiều đường tăng dài.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
edges = set()
if mode == "max":
    # Bạn i thử việc i − 1 trước (đang bị bạn i − 1 giữ) rồi mới tới việc i: mỗi lượt đi một chuỗi dài
    # i − 1 bạn rồi quay lui hết. Thêm cạnh ngẫu nhiên tới các việc nhỏ hơn (đều đã có người).
    n = k = 1000
    lst = []
    for i in range(1, n + 1):
        if i > 1:
            lst.append((i, i - 1))
        lst.append((i, i))
    edges = set(lst)
    extra = []
    while len(edges) < 5000:
        u = rng.randint(3, n)
        e = (u, rng.randint(1, u - 2))  # chỉ trỏ về việc đã có người: lượt nào cũng phải dò hết
        if e not in edges:
            edges.add(e)
            extra.append(e)
    by = {}
    for u, v in lst + extra:
        by.setdefault(u, []).append(v)
    lst = [(u, v) for u in range(1, n + 1) for v in by.get(u, [])]
else:
    n, k = rng.randint(1, 7), rng.randint(1, 7)
    want = rng.randint(0, n * k)
    for _ in range(want):
        edges.add((rng.randint(1, n), rng.randint(1, k)))
    lst = list(edges)
    rng.shuffle(lst)
print(n, k, len(lst))
for u, v in lst:
    print(u, v)
