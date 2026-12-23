# Trình chấm DONRAC: check.py <input> <expected> <output>
# Số lượt phải bằng đáp án; danh sách hàng và cột phải có tổng đúng bằng số đó và phủ mọi ô có rác.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
R, C, m = inp[0], inp[1], inp[2]
try:
    g = [int(t) for t in got]
except ValueError:
    fail("kết quả có ký tự không phải số")
if not g or g[0] != int(exp[0]):
    fail(f"số lượt phải là {exp[0]}")
try:
    a = g[1]
    rows = g[2:2 + a]
    b = g[2 + a]
    cols = g[3 + a:3 + a + b]
except IndexError:
    fail("thiếu danh sách hàng hoặc cột")
if len(rows) != a or len(cols) != b or len(g) != 3 + a + b:
    fail("độ dài danh sách không khớp")
if a + b != g[0]:
    fail(f"{a} hàng + {b} cột khác {g[0]}")
if len(set(rows)) != a or len(set(cols)) != b or any(not 1 <= r <= R for r in rows) or any(not 1 <= c <= C for c in cols):
    fail("hàng/cột lặp hoặc ngoài phạm vi")
rs, cs = set(rows), set(cols)
for i in range(m):
    r, c = inp[3 + 2 * i], inp[4 + 2 * i]
    if r not in rs and c not in cs:
        fail(f"ô ({r}, {c}) chưa được dọn")
