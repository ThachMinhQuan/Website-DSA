# Vét cạn cho BAOHAM: thử từng số x trong [1, N].
import sys

data = sys.stdin.read().split()
N, k = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + k]))
print(sum(1 for x in range(1, N + 1) if any(x % d == 0 for d in a)))
