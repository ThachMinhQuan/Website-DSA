# Sinh dữ liệu TUKHOA. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: 1..5 từ khoá ngắn (có thể trùng nhau, là hậu tố của nhau), văn bản ≤ 20 ký tự trên bảng chữ nhỏ.
# Bộ max: 2000 từ khoá tổng dài 10^5 (a^i b và các xâu ngẫu nhiên), văn bản 10^5 gần toàn chữ a.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    words = []
    total = 0
    for i in range(1, 300):
        w = "a" * i + "b"
        words.append(w)
        total += len(w)
    while total < 100000 - 60:
        w = "".join(rng.choice("ab") for _ in range(rng.randint(5, 50)))
        words.append(w)
        total += len(w)
    t = list("a" * 100000)
    for _ in range(300):
        t[rng.randrange(100000)] = "b"
    t = "".join(t)
else:
    alpha = rng.choice(["ab", "abc"])
    t = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 20)))
    words = []
    for _ in range(rng.randint(1, 5)):
        r = rng.random()
        if r < 0.4 and words:
            w = rng.choice(words)
            w = w[rng.randint(0, len(w) - 1):]  # hậu tố của từ đã có
        elif r < 0.7:
            a = rng.randint(0, len(t) - 1)
            w = t[a:a + rng.randint(1, 4)]
        else:
            w = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 4)))
        words.append(w)
print(len(words))
print("\n".join(words))
print(t)
