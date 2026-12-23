# Đối chiếu SOTAY bằng thư viện: split() tách từ, so từ với từ đảo ngược, Counter đếm chữ.
import sys
from collections import Counter

s = sys.stdin.readline().rstrip("\r\n")
ws = s.split()
print(len(ws))
print(sum(1 for w in ws if w == w[::-1]))
c = Counter(ch for ch in s if ch != " ")
best = min(c, key=lambda ch: (-c[ch], ch))
print(best, c[best])
