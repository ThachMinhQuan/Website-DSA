# Vét cạn: mọi xâu con (trái nhất trong các xâu dài nhất) và mọi dãy con.
import sys

s = sys.stdin.readline().strip()
n = len(s)
best = s[0]
for length in range(n, 0, -1):
    found = None
    for l in range(n - length + 1):
        t = s[l : l + length]
        if t == t[::-1]:
            found = t
            break
    if found:
        best = found
        break
lps = 0
for mask in range(1, 1 << n):
    t = "".join(s[i] for i in range(n) if mask >> i & 1)
    if t == t[::-1]:
        lps = max(lps, len(t))
print(best)
print(lps)
