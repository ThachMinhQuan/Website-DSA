# Đối chiếu TIMMAU bằng so sánh lát cắt t[i:i+m] == p của Python.
import sys

t, p = sys.stdin.read().split()
m = len(p)
pos = [i + 1 for i in range(len(t) - m + 1) if t[i:i + m] == p]
print(len(pos))
if pos:
    print(" ".join(map(str, pos)))
