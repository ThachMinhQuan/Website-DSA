# Trình chấm CHIADOI: check.py <input> <expected> <output>
# YES: so khớp từng số (cách chia là duy nhất). NO: kiểm tra chu trình lẻ có thật trong đồ thị.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, m = inp[0], inp[1]
edges = {(min(inp[2 + 2 * i], inp[3 + 2 * i]), max(inp[2 + 2 * i], inp[3 + 2 * i])) for i in range(m)}
if not got or got[0] != exp[0]:
    fail(f"dòng đầu phải là {exp[0]}")
if exp[0] == "YES":
    if got != exp:
        fail("cách chia khác đáp án")
    sys.exit(0)
try:
    k = int(got[1])
    cyc = list(map(int, got[2:]))
except (IndexError, ValueError):
    fail("thiếu độ dài hoặc danh sách đỉnh của chu trình")
if len(cyc) != k:
    fail(f"chu trình khai báo {k} đỉnh nhưng liệt kê {len(cyc)}")
if k < 3 or k % 2 == 0:
    fail(f"độ dài {k} không phải số lẻ ≥ 3")
if len(set(cyc)) != k or any(not 1 <= x <= n for x in cyc):
    fail("đỉnh trong chu trình lặp lại hoặc ngoài phạm vi")
for i in range(k):
    a, b = cyc[i], cyc[(i + 1) % k]
    if (min(a, b), max(a, b)) not in edges:
        fail(f"không có cạnh {a} – {b}")
