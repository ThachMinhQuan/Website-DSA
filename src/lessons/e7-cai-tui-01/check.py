# Bộ kiểm tra TUI: tập vật chọn có thể không duy nhất.
# Cách gọi: check.py <input> <expected (từ vét cạn)> <output cần kiểm>. Mã thoát 0 là đúng.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = open(sys.argv[1]).read().split()
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, W = int(inp[0]), int(inp[1])
w = [0] + [int(inp[2 + 2 * i]) for i in range(n)]
v = [0] + [int(inp[3 + 2 * i]) for i in range(n)]
if len(got) < 2:
    fail("thiếu dòng")
best = int(exp[0])
if int(got[0]) != best:
    fail(f"giá trị {got[0]} khác tối ưu {best}")
k = int(got[1])
ids = [int(x) for x in got[2:]]
if len(ids) != k:
    fail(f"khai báo {k} vật nhưng in {len(ids)} chỉ số")
if any(not 1 <= x <= n for x in ids) or ids != sorted(set(ids)):
    fail("chỉ số không hợp lệ, bị lặp hoặc không tăng dần")
if sum(w[x] for x in ids) > W:
    fail("vượt sức chứa")
if sum(v[x] for x in ids) != best:
    fail("tổng giá trị các vật chọn không bằng dòng 1")
