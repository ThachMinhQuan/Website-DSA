# Đối chiếu cho CATALAN: số nguyên chính xác bằng math.comb rồi mới lấy dư;
# với n nhỏ đếm thẳng số dãy ngoặc đúng và số cách chia kẹo bằng vét cạn.
import math
import sys
from functools import lru_cache

MOD = 1_000_000_007


def count_brackets(n):
    # đếm dãy ngoặc đúng 2n ký tự bằng duyệt mọi dãy 0/1 có n số 1
    total = 0
    for mask in range(1 << (2 * n)):
        if bin(mask).count("1") != n:
            continue
        bal = 0
        ok = True
        for i in range(2 * n):
            bal += 1 if mask >> i & 1 else -1
            if bal < 0:
                ok = False
                break
        total += ok
    return total


@lru_cache(maxsize=None)
def ways(n, k):  # chia n viên cho k em bằng cách thử số kẹo của em đầu
    if k == 1:
        return 1
    return sum(ways(n - x, k - 1) for x in range(n + 1))


data = sys.stdin.read().split()
q = int(data[0])
pos = 1
out = []
for _ in range(q):
    if data[pos] == "keo":
        n, k = int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        v = ways(n, k) if n <= 12 and k <= 6 else math.comb(n + k - 1, k - 1)
    else:
        n = int(data[pos + 1])
        pos += 2
        v = count_brackets(n) if n <= 7 else math.comb(2 * n, n) // (n + 1)
    out.append(v % MOD)
print("\n".join(map(str, out)))
