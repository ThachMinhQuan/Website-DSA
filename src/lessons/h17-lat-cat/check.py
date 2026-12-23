# Trình chấm CHANDICH: check.py <input> <expected> <output>
# Chi phí phải bằng đáp án; danh sách tuyến phải khác nhau, có tổng chi phí đúng bằng con số in ra,
# và sau khi đóng chúng thì không còn đường từ 1 tới n.
import sys
from collections import deque


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
try:
    g = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    fail("kết quả có ký tự không phải số")
n, m = inp[0], inp[1]
es = [(inp[2 + 3 * i], inp[3 + 3 * i], inp[4 + 3 * i]) for i in range(m)]
if not g or g[0] != int(exp[0]):
    fail(f"chi phí phải là {exp[0]}")
if len(g) < 2 or len(g) != 2 + g[1]:
    fail("số tuyến khai báo không khớp danh sách")
ids = g[2:]
if len(set(ids)) != len(ids) or any(not 1 <= i <= m for i in ids):
    fail("chỉ số tuyến lặp hoặc ngoài 1..m")
if sum(es[i - 1][2] for i in ids) != g[0]:
    fail("tổng chi phí các tuyến đóng khác con số in ra")
closed = set(ids)
adj = [[] for _ in range(n + 1)]
for i, (u, v, c) in enumerate(es, 1):
    if i not in closed:
        adj[u].append(v)
seen = [False] * (n + 1)
seen[1] = True
q = deque([1])
while q:
    u = q.popleft()
    for v in adj[u]:
        if not seen[v]:
            seen[v] = True
            q.append(v)
if seen[n]:
    fail("vẫn còn đường từ 1 tới n")
