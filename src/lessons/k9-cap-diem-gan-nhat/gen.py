# Sinh dữ liệu TRAMPHAT. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: 2 ≤ n ≤ 12, toạ độ [−8, 8] (đôi khi trùng, đôi khi cùng x).
# Bộ max: n = 5·10^4, toạ độ ±10^6; nửa số điểm trên vài đường thẳng đứng để dải giữa đông.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, M = 50000, 10 ** 6
    cols = [rng.randint(-M, M) for _ in range(5)]
    seen = set()
    pts = []
    while len(pts) < n:  # các điểm phân biệt để đáp án khác 0 và dải giữa thật sự phải làm việc
        q = (rng.choice(cols), rng.randint(-M, M)) if len(pts) % 2 else (rng.randint(-M, M), rng.randint(-M, M))
        if q not in seen:
            seen.add(q)
            pts.append(q)
else:
    n = rng.randint(2, 12)
    M = 8
    if rng.random() < 0.3:
        x = rng.randint(-M, M)
        pts = [(x + rng.randint(0, 1), rng.randint(-M, M)) for _ in range(n)]
    else:
        pts = [(rng.randint(-M, M), rng.randint(-M, M)) for _ in range(n)]
print(n)
print("\n".join(f"{a} {b}" for a, b in pts))
