# Đối chiếu SOSANH bằng so sánh trực tiếp hai lát cắt (không băm).
import sys

data = sys.stdin.read().split()
s = data[0]
q = int(data[1])
out = []
for k in range(q):
    l1, r1, l2, r2 = map(int, data[2 + 4 * k:6 + 4 * k])
    out.append("YES" if s[l1 - 1:r1] == s[l2 - 1:r2] else "NO")
print("\n".join(out))
