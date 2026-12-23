# Vét cạn: thử mọi số trong kho.
import sys

data = list(map(int, sys.stdin.read().split()))
q = data[0]
kho = []
out = []
for k in range(q):
    t, x = data[1 + 2 * k], data[2 + 2 * k]
    if t == 1:
        kho.append(x)
    else:
        out.append(str(max((x ^ y for y in kho), default=-1)))
print("\n".join(out))
