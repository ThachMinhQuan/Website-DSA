# Vét cạn: thử mọi hoán vị, lấy số lớn nhất (so bằng số nguyên của Python).
import sys
from itertools import permutations

data = sys.stdin.read().split()
n = int(data[0])
a = data[1 : 1 + n]
print(max(int("".join(p)) for p in permutations(a)))
