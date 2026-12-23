# Trình chấm PHATBAO: check.py <input> <expected> <output>
# NO phải khớp. YES: m + 1 đỉnh, mỗi bước đi qua một con phố có thật, mỗi phố dùng đúng một lần.
import sys
from collections import Counter


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, m = inp[0], inp[1]
streets = Counter((min(inp[2 + 2 * i], inp[3 + 2 * i]), max(inp[2 + 2 * i], inp[3 + 2 * i])) for i in range(m))
if not got or got[0] != exp[0]:
    fail(f"dòng đầu phải là {exp[0]}")
if exp[0] == "NO":
    if len(got) != 1:
        fail("sau NO không được in thêm")
    sys.exit(0)
try:
    path = list(map(int, got[1:]))
except ValueError:
    fail("đường đi có giá trị không phải số")
if len(path) != m + 1:
    fail(f"cần {m + 1} đỉnh, nhận {len(path)}")
walked = Counter((min(path[i], path[i + 1]), max(path[i], path[i + 1])) for i in range(m))
if walked != streets:
    bad = next(iter((walked - streets) or (streets - walked)))
    fail(f"phố {bad[0]} – {bad[1]} bị đi sai số lần")
