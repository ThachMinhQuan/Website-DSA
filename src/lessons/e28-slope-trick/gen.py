# Sinh dữ liệu DUOI. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 9, a trong [0, 15], d trong [0, 4] (có d = 0: camera đứng yên, đáp án theo trung vị).
# Bộ max: n = 2·10^5, a đến 10^9 dao động mạnh, d = 10^7.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, d = 200000, 10 ** 7
    a = [rng.randint(0, 10 ** 9) for _ in range(n)]
else:
    n = rng.randint(1, 9)
    d = rng.randint(0, 4)
    a = [rng.randint(0, 15) for _ in range(n)]
print(n, d)
print(*a)
