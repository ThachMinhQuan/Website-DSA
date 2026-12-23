# Đối chiếu cho TOHOP: dùng itertools (đều sinh theo thứ tự từ điển khi đầu vào tăng dần).
import sys
from itertools import combinations, combinations_with_replacement, permutations, product

n, k, t = map(int, sys.stdin.read().split()[:3])
src = range(1, n + 1)
f = {1: combinations(src, k), 2: combinations_with_replacement(src, k), 3: permutations(src, k), 4: product(src, repeat=k)}[t]
res = [" ".join(map(str, c)) for c in f]
sys.stdout.write(str(len(res)) + "\n" + "".join(s + "\n" for s in res))
