# Vét cạn: mảng nhãn nhóm, nối hai nhóm thì đổi nhãn cả nhóm nhỏ (O(n) mỗi lần nối).
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
lab = list(range(n + 1))
out = []
for k in range(q):
    t, u, v = int(data[2 + 3 * k]), int(data[3 + 3 * k]), int(data[4 + 3 * k])
    if t == 1:
        a, b = lab[u], lab[v]
        if a != b:
            for i in range(1, n + 1):
                if lab[i] == b:
                    lab[i] = a
    else:
        out.append("YES" if lab[u] == lab[v] else "NO")
cnt = {}
for i in range(1, n + 1):
    cnt[lab[i]] = cnt.get(lab[i], 0) + 1
out.append(f"{len(cnt)} {max(cnt.values())}")
print("\n".join(out))
