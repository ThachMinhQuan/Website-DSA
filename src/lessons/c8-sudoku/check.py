# Bộ kiểm tra SUDOKU: lời giải có thể không duy nhất.
# Cách gọi: check.py <input> <expected (từ vét cạn)> <output cần kiểm>. Mã thoát 0 là đúng.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n = int(data[0])
b = 2 if n == 4 else 3
given = [[int(data[1 + r * n + c]) for c in range(n)] for r in range(n)]
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if exp == ["-1"]:
    if got != ["-1"]:
        fail("không có lời giải nhưng lời giải in một bảng")
    sys.exit(0)
if got == ["-1"]:
    fail("có lời giải nhưng in -1")
if len(got) != n * n:
    fail(f"cần {n * n} số, nhận {len(got)}")
try:
    g = [[int(got[r * n + c]) for c in range(n)] for r in range(n)]
except ValueError:
    fail("có giá trị không phải số nguyên")
want = list(range(1, n + 1))
for r in range(n):
    for c in range(n):
        if given[r][c] and g[r][c] != given[r][c]:
            fail(f"ô ({r + 1}, {c + 1}) bị đổi so với đề")
for i in range(n):
    if sorted(g[i]) != want:
        fail(f"hàng {i + 1} sai")
    if sorted(g[r][i] for r in range(n)) != want:
        fail(f"cột {i + 1} sai")
for br in range(0, n, b):
    for bc in range(0, n, b):
        if sorted(g[r][c] for r in range(br, br + b) for c in range(bc, bc + b)) != want:
            fail(f"khối ở ({br + 1}, {bc + 1}) sai")
