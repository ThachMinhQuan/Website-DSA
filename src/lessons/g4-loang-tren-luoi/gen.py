# Sinh dữ liệu VETINH. Cách gọi: gen.py <seed> <small|max>
# '#' là đất, '.' là nước.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    r = c = 700
    p = 0.55
else:
    r, c = rng.randint(1, 6), rng.randint(1, 6)
    p = rng.choice([0.3, 0.5, 0.7])
print(r, c)
for _ in range(r):
    print("".join("#" if rng.random() < p else "." for _ in range(c)))
