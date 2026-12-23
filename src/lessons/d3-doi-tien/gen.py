# Sinh dữ liệu DOITIEN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    k, S = 100, 10000
    coins = rng.sample(range(2, 1001), k)
else:
    k = rng.randint(1, 6)
    S = rng.randint(0, 80)
    coins = rng.sample(range(1, 26), k)
    if rng.random() < 0.5 and 1 not in coins:
        coins[0] = 1
print(k, S)
print(*coins)
