# Đối chiếu HAUTO: sắp các hậu tố bằng so xâu trực tiếp, LCP bằng so từng ký tự,
# số xâu con khác nhau bằng tập hợp mọi xâu con. Chỉ dùng cho bộ nhỏ.
import sys

s = sys.stdin.readline().strip()
n = len(s)
sa = sorted(range(n), key=lambda i: s[i:])
lcp = []
for t in range(1, n):
    a, b = s[sa[t - 1]:], s[sa[t]:]
    h = 0
    while h < min(len(a), len(b)) and a[h] == b[h]:
        h += 1
    lcp.append(h)
distinct = len({s[i:j] for i in range(n) for j in range(i + 1, n + 1)})
print(" ".join(str(x + 1) for x in sa))
print(distinct)
if n > 1:
    print(" ".join(map(str, lcp)))
