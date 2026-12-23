# Sinh dữ liệu LAPLAI. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: xâu ≤ 20 ký tự, thường có chu kỳ để hộp Z dài và được dùng lại nhiều.
# Bộ max: n = 2·10^5 gần toàn 'a' (tổng z cỡ 2·10^10, cần long long).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    s = list("a" * n)
    s[n // 2] = "b"
    s = "".join(s)
else:
    alpha = rng.choice(["ab", "abc"])
    n = rng.randint(1, 20)
    if rng.random() < 0.7:
        per = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 4)))
        t = list((per * (n // len(per) + 1))[:n])
        for _ in range(rng.randint(0, 2)):
            t[rng.randrange(n)] = rng.choice(alpha)
        s = "".join(t)
    else:
        s = "".join(rng.choice(alpha) for _ in range(n))
print(s)
