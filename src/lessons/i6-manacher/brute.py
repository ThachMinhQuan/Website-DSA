# Đối chiếu GUONG: xét mọi đoạn con s[a..b], kiểm tra đối xứng bằng đảo xâu. O(n^3) cho bộ nhỏ.
import sys

s = sys.stdin.readline().strip()
n = len(s)
cnt = 0
best, start = 0, 0
for a in range(n):
    for b in range(a, n):
        w = s[a:b + 1]
        if w == w[::-1]:
            cnt += 1
            if len(w) > best or (len(w) == best and a < start):
                best, start = len(w), a
print(best, start + 1)
print(cnt)
