# Sinh dữ liệu HAUNGAU. Cách gọi: gen.py <seed> <small|max> [n]
# small: n ≤ 21 (với n = 22 quay lui vét cạn trong brute.py đã chậm).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    print(int(sys.argv[3]) if len(sys.argv) > 3 else 2000)
else:
    print(rng.randint(1, 21))
