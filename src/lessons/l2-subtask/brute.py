# Đối chiếu GHEPDOI: đếm tần suất từng giá trị bằng Counter, cộng c[x]·c[S−x] với x < S−x và C(c[x], 2) khi 2x = S.
import sys
from collections import Counter

data = list(map(int, sys.stdin.read().split()))
n, S = data[0], data[1]
c = Counter(data[2:2 + n])
ans = 0
for x, k in c.items():
    y = S - x
    if x < y:
        ans += k * c.get(y, 0)
    elif x == y:
        ans += k * (k - 1) // 2
print(ans)
