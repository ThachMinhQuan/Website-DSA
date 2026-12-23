# Vét cạn CUMBEN theo định nghĩa: duyệt mọi tập đỉnh S (n nhỏ). S "bền" khi đồ thị con cảm sinh liên thông,
# có ít nhất một cạnh, và nếu |S| >= 3 thì gỡ bất kỳ đỉnh nào vẫn liên thông. Khối là tập bền tối đại;
# đỉnh không có cạnh nào là khối một đỉnh.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [0] * (n + 1)
deg = [0] * (n + 1)
for i in range(m):
    u, v = data[2 + 2 * i], data[3 + 2 * i]
    adj[u] |= 1 << v
    adj[v] |= 1 << u
    deg[u] += 1
    deg[v] += 1


def connected(mask):
    if mask == 0:
        return True
    start = mask & -mask
    seen = start
    frontier = start
    while frontier:
        b = frontier & -frontier
        frontier ^= b
        v = b.bit_length() - 1
        nxt = adj[v] & mask & ~seen
        seen |= nxt
        frontier |= nxt
    return seen == mask


good = []
for mask in range(1, 1 << (n + 1)):
    if mask & 1:
        continue
    size = bin(mask).count("1")
    if size < 2 or not connected(mask):
        continue
    ok = True
    if size >= 3:
        x = mask
        while x:
            b = x & -x
            x ^= b
            if not connected(mask ^ b):
                ok = False
                break
    if ok:
        good.append(mask)
blocks = [s for s in good if not any(t != s and (t & s) == s for t in good)]
for v in range(1, n + 1):
    if deg[v] == 0:
        blocks.append(1 << v)
cnt = [0] * (n + 1)
for s in blocks:
    for v in range(1, n + 1):
        if s >> v & 1:
            cnt[v] += 1
print(len(blocks), max(bin(s).count("1") for s in blocks))
print(" ".join(map(str, cnt[1:])))
