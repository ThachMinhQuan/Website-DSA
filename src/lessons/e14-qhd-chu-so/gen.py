# Sinh dữ liệu CHUSO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    A, B, K = 123456789012345, 10**18, 7
else:
    hi = rng.choice([20, 300, 3000])
    A = rng.randint(0, hi)
    B = rng.randint(A, hi)
    K = rng.randint(1, 15)
print(A, B, K)
