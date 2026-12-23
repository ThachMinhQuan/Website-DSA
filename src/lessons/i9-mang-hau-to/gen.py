# Sinh dữ liệu HAUTO. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 14 trên bảng chữ nhỏ, hay có chu kỳ (cần nhiều vòng nhân đôi, LCP lớn).
# Bộ max: n = 5·10^4 toàn chữ a trừ một ký tự cuối: phải chạy đủ log n vòng nhân đôi.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    s = "a" * 49999 + "b"
else:
    alpha = rng.choice(["ab", "abc"])
    n = rng.randint(1, 14)
    if rng.random() < 0.6:
        per = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 3)))
        t = list((per * (n // len(per) + 1))[:n])
        if rng.random() < 0.5:
            t[rng.randrange(n)] = rng.choice(alpha)
        s = "".join(t)
    else:
        s = "".join(rng.choice(alpha) for _ in range(n))
print(s)
