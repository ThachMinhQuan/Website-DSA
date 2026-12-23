# Vét cạn HOHANG: đánh dấu mọi tổ tiên của u (kể cả u), rồi đi từ v lên tới đỉnh được đánh dấu đầu tiên.
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
par = [0, 0] + data[2:n + 1]
out = []
pos = n + 1
for _ in range(q):
    u, v = data[pos], data[pos + 1]
    pos += 2
    anc = set()
    x = u
    while x:
        anc.add(x)
        x = par[x]
    x = v
    while x not in anc:
        x = par[x]
    out.append(x)
print("\n".join(map(str, out)))
