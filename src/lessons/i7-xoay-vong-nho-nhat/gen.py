# Sinh dữ liệu VONGHAT. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 16 trên bảng chữ nhỏ, hay có chu kỳ (nhiều vị trí cho cùng xâu nhỏ nhất, k chạy dài).
# Bộ max: n = 2·10^5, xâu (a^{t} b) lặp lại với một chỗ sửa: so sánh dài trước khi lệch.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    block = "a" * 499 + "b"
    s = list((block * (n // len(block) + 1))[:n])
    s[n // 3] = "b"
    s = "".join(s)
else:
    alpha = rng.choice(["ab", "abc"])
    n = rng.randint(1, 16)
    if rng.random() < 0.6:
        per = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 4)))
        t = list((per * (n // len(per) + 1))[:n])
        if rng.random() < 0.5:
            t[rng.randrange(n)] = rng.choice(alpha)
        s = "".join(t)
    else:
        s = "".join(rng.choice(alpha) for _ in range(n))
print(s)
