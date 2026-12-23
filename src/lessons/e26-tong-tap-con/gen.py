# Sinh dữ liệu ROINHAU. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, B = 200000, 18
    # mỗi bit bật với xác suất 1/4 để có nhiều cặp rời nhau
    a = [sum(1 << b for b in range(B) if rng.random() < 0.25) for _ in range(n)]
else:
    n, B = rng.randint(1, 15), rng.randint(1, 5)
    a = [rng.randint(0, (1 << B) - 1) for _ in range(n)]
print(n, B)
print(*a)
