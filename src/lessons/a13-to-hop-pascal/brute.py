# Đối chiếu cho TOHOP: n nhỏ dùng math.perm/math.comb chính xác rồi lấy dư;
# n lớn tính tích trực tiếp theo modulo và chia bằng pow(x, MOD - 2, MOD).
import math
import sys

MOD = 1_000_000_007
data = sys.stdin.read().split()
q = int(data[0])
out = []
for t in range(q):
    n, k = int(data[1 + 2 * t]), int(data[2 + 2 * t])
    if n <= 3000:
        out.append(f"{math.perm(n, k) % MOD} {math.comb(n, k) % MOD}")
    else:
        a = 1
        for x in range(n - k + 1, n + 1):
            a = a * x % MOD
        kf = 1
        for x in range(1, k + 1):
            kf = kf * x % MOD
        out.append(f"{a} {a * pow(kf, MOD - 2, MOD) % MOD}")
print("\n".join(out))
