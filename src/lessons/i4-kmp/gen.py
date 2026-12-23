# Sinh dữ liệu KHAUHIEU. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: T ≤ 20, P ≤ 7 trên bảng chữ nhỏ, thường có chu kỳ (π lớn, nhiều lần nhảy lùi, lần xuất hiện chồng nhau).
# Bộ max: |T| = 2·10^5, |P| = 10^5 dạng a…ab lặp, nhiều lần lùi; thêm lần xuất hiện ở cuối.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def periodic(n, alpha):
    per = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 3)))
    s = list((per * (n // len(per) + 1))[:n])
    for _ in range(rng.randint(0, 2)):
        s[rng.randrange(n)] = rng.choice(alpha)
    return "".join(s)


if mode == "max":
    p = "a" * 99999 + "b"
    t = "a" * 100000 + p
else:
    alpha = rng.choice(["ab", "abc"])
    n = rng.randint(1, 20)
    t = periodic(n, alpha) if rng.random() < 0.7 else "".join(rng.choice(alpha) for _ in range(n))
    m = rng.randint(1, 7)
    if rng.random() < 0.5 and m <= n:
        a = rng.randint(0, n - m)
        p = t[a:a + m]
    else:
        p = periodic(m, alpha)
print(t)
print(p)
