# Đối chiếu cho HOANVI: itertools.permutations sinh theo thứ tự từ điển; tìm p rồi lấy k hoán vị sau nó.
import sys
from itertools import permutations

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
p = tuple(map(int, data[2:2 + n]))
out = []
found = False
for q in permutations(range(1, n + 1)):
    if found:
        out.append(" ".join(map(str, q)))
        if len(out) == k:
            break
    elif q == p:
        found = True
sys.stdout.write("".join(s + "\n" for s in out))
