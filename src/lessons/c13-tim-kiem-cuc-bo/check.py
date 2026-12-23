# Bộ kiểm tra HAUNGAU: mọi cách đặt đúng đều được chấp nhận.
# Cách gọi: check.py <input> <expected (từ vét cạn)> <output cần kiểm>. Mã thoát 0 là đúng.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


n = int(open(sys.argv[1]).read().split()[0])
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if exp == ["-1"]:
    if got != ["-1"]:
        fail("không có cách đặt nhưng lời giải in một cách đặt")
    sys.exit(0)
if got == ["-1"]:
    fail("có cách đặt nhưng in -1")
if len(got) != n:
    fail(f"cần {n} số, nhận {len(got)}")
try:
    c = [int(x) for x in got]
except ValueError:
    fail("có giá trị không phải số nguyên")
if sorted(c) != list(range(1, n + 1)):
    fail("hai hậu cùng cột hoặc cột ngoài 1..n")
if len({r + c[r] for r in range(n)}) != n or len({r - c[r] for r in range(n)}) != n:
    fail("có hai hậu cùng đường chéo")
