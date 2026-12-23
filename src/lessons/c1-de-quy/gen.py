# Sinh dữ liệu DEQUY. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
n = 70 if mode == "max" else rng.randint(0, 70)
print(n)
