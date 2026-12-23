# Vét cạn cho TONGCAP: đếm trực tiếp mọi cặp.
import sys
from itertools import combinations

data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
print(sum(1 for x, y in combinations(a, 2) if x + y == S))
