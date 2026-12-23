# Sinh dữ liệu TRACUU. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: s ≤ 12 trên bảng chữ nhỏ (hay có chu kỳ: nhiều lần tách trạng thái), 1..5 truy vấn ngắn.
# Bộ max: s ngẫu nhiên trên {a, b} dài 10^5 (gần 2n trạng thái, nhiều lần tách), 10^4 truy vấn dài 10.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    s = "".join(rng.choice("ab") for _ in range(100000))
    qs = []
    for _ in range(10000):
        if rng.random() < 0.7:
            i = rng.randrange(len(s) - 10)
            qs.append(s[i:i + 10])
        else:
            qs.append("".join(rng.choice("ab") for _ in range(10)))
else:
    alpha = rng.choice(["ab", "abc"])
    n = rng.randint(1, 12)
    if rng.random() < 0.6:
        per = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 3)))
        t = list((per * (n // len(per) + 1))[:n])
        if rng.random() < 0.5:
            t[rng.randrange(n)] = rng.choice(alpha)
        s = "".join(t)
    else:
        s = "".join(rng.choice(alpha) for _ in range(n))
    qs = []
    for _ in range(rng.randint(1, 5)):
        if rng.random() < 0.6:
            i = rng.randrange(n)
            qs.append(s[i:i + rng.randint(1, 4)])
        else:
            qs.append("".join(rng.choice(alpha) for _ in range(rng.randint(1, 4))))
print(s)
print(len(qs))
print("\n".join(qs))
