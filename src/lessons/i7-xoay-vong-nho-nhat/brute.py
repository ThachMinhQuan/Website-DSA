# Đối chiếu VONGHAT: thử mọi vị trí cắt, giữ xâu nhỏ nhất (gặp bằng thì giữ vị trí nhỏ hơn).
import sys

s = sys.stdin.readline().strip()
n = len(s)
best = 0
for i in range(1, n):
    if s[i:] + s[:i] < s[best:] + s[:best]:
        best = i
print(best + 1)
print(s[best:] + s[:best])
