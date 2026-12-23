# Sinh dữ liệu HANOI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
print(18 if mode == "max" else rng.randint(0, 10))
