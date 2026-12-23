# Sinh dữ liệu SACMAU. Cách gọi: gen.py <seed> <small|max>
# Cây ngẫu nhiên nhãn xáo, màu 1..K. Bộ max: n = 10^5, màu gần như khác nhau hết (tập lớn),
# cây nhị phân đầy đủ (mỗi màu bị chuyển cỡ log n lần, trường hợp xấu nhất của gộp nhỏ vào lớn).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, K = 100000, 10 ** 9
else:
    n = rng.randint(1, 10)
    K = rng.choice([1, 2, 3, n + 2])
lab = list(range(1, n + 1))
rng.shuffle(lab)
edges = []
for i in range(2, n + 1):
    if mode == "max":
        p = i // 2  # cây nhị phân đầy đủ: hai tập ngang cỡ gộp nhau ở mọi tầng
    else:
        p = rng.randint(1, i - 1)
    edges.append((lab[p - 1], lab[i - 1]))
rng.shuffle(edges)
print(n)
print(" ".join(str(rng.randint(1, K)) for _ in range(n)))
for u, v in edges:
    print(u, v) if rng.random() < 0.5 else print(v, u)
