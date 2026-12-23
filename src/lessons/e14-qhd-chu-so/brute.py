# Vét cạn: thử từng số trong [A, B].
import sys

A, B, K = map(int, sys.stdin.read().split()[:3])
print(sum(1 for x in range(A, B + 1) if sum(map(int, str(x))) % K == 0))
