# Sinh dữ liệu TSP. Cách gọi: gen.py <seed> <small|max>
# small: n ≤ 8, chi phí ngẫu nhiên (đôi khi rất ít giá trị khác nhau, nhiều hành trình hòa).
# max: n = 12, kiểu đối kháng với cận: mỗi cặp (2i, 2i+1) có cạnh giá 1 cho nhau, còn lại 1000..1010.
#      Cận "cạnh ra rẻ nhất" rất thấp vì hành trình không thể dùng hết các cạnh giá 1, nên cắt nhánh muộn.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 12
    c = [[0 if i == j else 1 if (i ^ 1) == j else rng.randint(1000, 1010) for j in range(n)] for i in range(n)]
else:
    n = rng.randint(1, 8)
    hi = 1000 if rng.random() < 0.7 else rng.randint(1, 5)
    c = [[0 if i == j else rng.randint(1, hi) for j in range(n)] for i in range(n)]
print(n)
for row in c:
    print(" ".join(map(str, row)))
