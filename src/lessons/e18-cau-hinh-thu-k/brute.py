# Vét cạn: liệt kê mọi xâu nhị phân độ dài n theo thứ tự từ điển, giữ xâu không chứa "11".
import sys
from itertools import product

n, k = map(int, sys.stdin.read().split()[:2])
good = ["".join(t) for t in product("01", repeat=n) if "11" not in "".join(t)]
print(len(good))
print(good[k - 1] if k <= len(good) else -1)
