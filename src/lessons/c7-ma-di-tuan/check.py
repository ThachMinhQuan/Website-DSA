# Bộ kiểm tra MADITUAN: hành trình có thể không duy nhất.
# Cách gọi: check.py <input> <expected (từ vét cạn)> <output cần kiểm>. Mã thoát 0 là đúng.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


n, r0, c0 = map(int, open(sys.argv[1]).read().split()[:3])
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if exp == ["-1"]:
    if got != ["-1"]:
        fail("không có hành trình nhưng lời giải in một bảng")
    sys.exit(0)
if got == ["-1"]:
    fail("có hành trình nhưng lời giải in -1")
if len(got) != n * n:
    fail(f"cần {n * n} số, nhận {len(got)}")
try:
    vals = [int(x) for x in got]
except ValueError:
    fail("có giá trị không phải số nguyên")
if sorted(vals) != list(range(1, n * n + 1)):
    fail("bảng không chứa đúng các số 1..n*n")
pos = {}
for i, v in enumerate(vals):
    pos[v] = (i // n, i % n)
if pos[1] != (r0 - 1, c0 - 1):
    fail("bước 1 không ở ô xuất phát")
for k in range(1, n * n):
    (a, b), (c, d) = pos[k], pos[k + 1]
    if sorted((abs(a - c), abs(b - d))) != [1, 2]:
        fail(f"bước {k} → {k + 1} không phải nước đi của quân mã")
