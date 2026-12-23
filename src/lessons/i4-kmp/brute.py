# Đối chiếu KHAUHIEU theo đúng định nghĩa: π[i] = độ dài lớn nhất L < i + 1 mà P[:L] == P[i+1-L:i+1];
# vị trí xuất hiện tìm bằng so lát cắt.
import sys

t, p = sys.stdin.read().split()
m = len(p)
pi = []
for i in range(m):
    best = 0
    for L in range(1, i + 1):
        if p[:L] == p[i + 1 - L:i + 1]:
            best = L
    pi.append(best)
pos = [i + 1 for i in range(len(t) - m + 1) if t[i:i + m] == p]
print(" ".join(map(str, pi)))
print(len(pos))
if pos:
    print(" ".join(map(str, pos)))
