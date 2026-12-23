# Sinh dữ liệu SOSANH. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: xâu ngắn trên bảng chữ nhỏ, thường có chu kỳ để nhiều câu trả lời YES; đôi khi hai đoạn khác độ dài.
# Bộ max: n = 10^5, q = 5·10^4, xâu gần tuần hoàn, đoạn dài.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def make(n, alpha):
    if rng.random() < 0.6:
        per = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 4)))
        s = list((per * (n // len(per) + 1))[:n])
        for _ in range(rng.randint(0, 2)):
            s[rng.randrange(n)] = rng.choice(alpha)
        return "".join(s)
    return "".join(rng.choice(alpha) for _ in range(n))


def query(n):
    ln = rng.randint(1, n)
    l1 = rng.randint(1, n - ln + 1)
    l2 = rng.randint(1, n - ln + 1)
    r1, r2 = l1 + ln - 1, l2 + ln - 1
    if rng.random() < 0.15 and r2 < n:
        r2 += 1
    return l1, r1, l2, r2


if mode == "max":
    n, q = 100000, 50000
    s = make(n, "ab")
else:
    n, q = rng.randint(1, 12), rng.randint(1, 6)
    s = make(n, rng.choice(["ab", "abc"]))
print(s)
print(q)
for _ in range(q):
    print(*query(n))
