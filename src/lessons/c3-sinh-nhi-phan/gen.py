# Sinh dữ liệu NHIPHAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
print(20 if mode == "max" else rng.randint(1, 12))
