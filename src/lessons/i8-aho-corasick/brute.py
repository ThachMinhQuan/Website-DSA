# Đối chiếu TUKHOA: với mỗi từ khoá, thử mọi vị trí của T (so lát cắt).
import sys

data = sys.stdin.read().split()
k = int(data[0])
words = data[1:1 + k]
t = data[1 + k]
for w in words:
    m = len(w)
    print(sum(1 for i in range(len(t) - m + 1) if t[i:i + m] == w))
