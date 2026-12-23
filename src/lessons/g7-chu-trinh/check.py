# Trình chấm BETAC: check.py <input> <expected> <output>
# NO: phải khớp. YES: kiểm tra vòng có hướng x1 -> x2 -> ... -> xk -> x1 có thật trong đồ thị.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, m = inp[0], inp[1]
edges = {(inp[2 + 2 * i], inp[3 + 2 * i]) for i in range(m)}
if not got or got[0] != exp[0]:
    fail(f"dòng đầu phải là {exp[0]}")
if exp[0] == "NO":
    if len(got) != 1:
        fail("sau NO không được in thêm")
    sys.exit(0)
try:
    k = int(got[1])
    cyc = list(map(int, got[2:]))
except (IndexError, ValueError):
    fail("thiếu độ dài hoặc danh sách đỉnh của vòng")
if len(cyc) != k:
    fail(f"vòng khai báo {k} đỉnh nhưng liệt kê {len(cyc)}")
if k < 2:
    fail("vòng phải có ít nhất 2 đỉnh")
if len(set(cyc)) != k or any(not 1 <= x <= n for x in cyc):
    fail("đỉnh trong vòng lặp lại hoặc ngoài phạm vi")
for i in range(k):
    a, b = cyc[i], cyc[(i + 1) % k]
    if (a, b) not in edges:
        fail(f"không có cạnh {a} -> {b}")
