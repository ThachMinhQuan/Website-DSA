# Trình chấm CAPQUANG: check.py <input> <expected> <output>
# Dòng 1 (tổng hoặc -1) phải khớp. Nếu có cây: n - 1 số cha phải là cạnh có thật, tạo thành cây gốc 1, tổng đúng.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, m = inp[0], inp[1]
cost = {}
for i in range(m):
    u, v, w = inp[2 + 3 * i], inp[3 + 3 * i], inp[4 + 3 * i]
    cost[(min(u, v), max(u, v))] = w
if not got or got[0] != exp[0]:
    fail(f"tổng phải là {exp[0]}, nhận {got[0] if got else '(trống)'}")
if exp[0] == "-1":
    if len(got) != 1:
        fail("sau -1 không được in thêm")
    sys.exit(0)
try:
    par = [0, 0] + list(map(int, got[1:]))
except ValueError:
    fail("mảng cha có giá trị không phải số")
if len(par) != n + 1:
    fail(f"cần {n - 1} số cha, nhận {len(par) - 2}")
total = 0
for v in range(2, n + 1):
    p = par[v]
    key = (min(p, v), max(p, v))
    if key not in cost:
        fail(f"không có đường cáp {p} – {v}")
    total += cost[key]
if total != int(exp[0]):
    fail(f"tổng các cạnh cha là {total}, không phải {exp[0]}")
for v in range(2, n + 1):
    x, steps = v, 0
    while x != 1:
        x = par[x]
        steps += 1
        if steps > n:
            fail(f"đi theo cha từ {v} không về được làng 1 (có vòng)")
