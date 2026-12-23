# Sinh dữ liệu QUAYHANG. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 12, a nhỏ (nhiều giá trị bằng nhau: nhiều cách hoà, kiểm tra cách phá hoà), K từ 0 đến n.
# Bộ max: n = 10^5, a đến 10^6, K = n/4 (ràng buộc có tác dụng).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 100000
    a = [rng.randint(0, 1000000) for _ in range(n)]
    K = n // 4
else:
    n = rng.randint(1, 12)
    top = rng.choice([3, 9, 50])
    a = [rng.randint(0, top) for _ in range(n)]
    K = rng.randint(0, n)
print(n, K)
print(*a)
