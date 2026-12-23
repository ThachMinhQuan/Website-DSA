# Vét cạn: quay lui đặt hậu từng hàng, dừng ở cách đặt đầu tiên (chỉ để biết có hay không và để checker so).
import sys

sys.setrecursionlimit(10000)
n = int(sys.stdin.read().split()[0])
col = [0] * n
used_c, used_d1, used_d2 = set(), set(), set()


def go(r):
    if r == n:
        return True
    for c in range(n):
        if c not in used_c and r + c not in used_d1 and r - c not in used_d2:
            col[r] = c
            used_c.add(c)
            used_d1.add(r + c)
            used_d2.add(r - c)
            if go(r + 1):
                return True
            used_c.discard(c)
            used_d1.discard(r + c)
            used_d2.discard(r - c)
    return False


print(*[c + 1 for c in col] if go(0) else [-1])
