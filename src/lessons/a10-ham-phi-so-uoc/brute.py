# Vét cạn cho SOUOC.
# n nhỏ: phi đếm bằng gcd, ước duyệt từ 1 đến n.
# n lớn: ước duyệt đến căn n; phi bằng bao hàm loại trừ trên tập ước nguyên tố.
import sys
from math import gcd

data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    n = int(data[1 + k])
    if n <= 20000:
        phi = sum(1 for i in range(1, n + 1) if gcd(i, n) == 1)
        divs = [d for d in range(1, n + 1) if n % d == 0]
        out.append(f"{phi} {len(divs)} {sum(divs)}")
        continue
    cnt = tot = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            cnt += 1
            tot += d
            if d != n // d:
                cnt += 1
                tot += n // d
        d += 1
    primes = []
    x = n
    d = 2
    while d * d <= x:
        if x % d == 0:
            primes.append(d)
            while x % d == 0:
                x //= d
        d += 1
    if x > 1:
        primes.append(x)
    phi = 0
    for mask in range(1 << len(primes)):
        prod = 1
        bits = 0
        for i, p in enumerate(primes):
            if mask >> i & 1:
                prod *= p
                bits += 1
        phi += (-1) ** bits * (n // prod)
    out.append(f"{phi} {cnt} {tot}")
print("\n".join(out))
