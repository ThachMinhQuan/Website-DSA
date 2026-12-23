# Sinh dữ liệu DOIXUNG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    half = "".join(rng.choice("abc") for _ in range(500))
    s = "".join(rng.choice("ab") for _ in range(500)) + half + half[::-1] + "".join(rng.choice("ab") for _ in range(500))
else:
    n = rng.randint(1, 11)
    s = "".join(rng.choice(rng.choice(["ab", "abc"])) for _ in range(n))
print(s)
