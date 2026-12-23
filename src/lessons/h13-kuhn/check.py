# Trình chấm GHEPVIEC: check.py <input> <expected> <output>
# Số cặp phải bằng đáp án; danh sách phải là cặp ghép hợp lệ (đúng cạnh, mỗi việc tối đa một bạn) có đúng số cặp đó.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, k, m = inp[0], inp[1], inp[2]
edges = {(inp[3 + 2 * i], inp[4 + 2 * i]) for i in range(m)}
if not got or got[0] != exp[0]:
    fail(f"số cặp phải là {exp[0]}")
if len(got) != n + 1:
    fail(f"cần đúng {n} số sau số cặp")
try:
    a = [int(t) for t in got[1:]]
except ValueError:
    fail("danh sách không phải số nguyên")
used = set()
cnt = 0
for u, v in enumerate(a, 1):
    if v == 0:
        continue
    if (u, v) not in edges:
        fail(f"bạn {u} không làm được việc {v}")
    if v in used:
        fail(f"việc {v} giao cho hai bạn")
    used.add(v)
    cnt += 1
if cnt != int(exp[0]):
    fail(f"danh sách có {cnt} cặp, khác {exp[0]}")
