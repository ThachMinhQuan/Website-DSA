# Đối chiếu cho BANGBAM: dùng set có sẵn của Python.
import sys

data = sys.stdin.read().split()
q = int(data[0])
s = set()
out = []
for k in range(q):
    t, x = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if t == 1:
        s.add(x)
    elif t == 2:
        s.discard(x)
    else:
        out.append("1" if x in s else "0")
sys.stdout.write("\n".join(out) + ("\n" if out else ""))
