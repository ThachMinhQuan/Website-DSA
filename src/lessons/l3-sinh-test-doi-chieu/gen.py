# Sinh dữ liệu TIMLOI. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: R ≤ 60, nmax ≤ 8, khoảng giá trị đủ kiểu: toàn dương (không bao giờ thấy lỗi), lệch âm (thấy sớm), đối xứng.
# Bộ max: R = 1000, nmax = 30, giá trị không âm: chạy đủ 1000 lượt mà không thấy lỗi.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    print(rng.randrange(2**31), 1000, 30, 0, 1000)
else:
    kind = rng.randint(0, 3)
    if kind == 0:
        lo, hi = 0, rng.randint(0, 20)
    elif kind == 1:
        lo, hi = -rng.randint(1, 20), rng.randint(-1, 3)
    else:
        v = rng.randint(1, 1000)
        lo, hi = -v, rng.randint(-v, v)
    print(rng.randrange(2**31), rng.randint(1, 60), rng.randint(1, 8), lo, hi)
