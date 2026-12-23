# Trình chấm CHONCA: check.py <input> <expected> <output>
# Dòng đầu phải trùng YES/NO với đáp án. Nếu YES: kiểm tra n số 0/1 thoả mọi yêu cầu.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, m = inp[0], inp[1]
if not got or got[0] != exp[0]:
    fail(f"dòng đầu phải là {exp[0]}")
if exp[0] == "NO":
    if len(got) != 1:
        fail("NO thì không in thêm gì")
    sys.exit(0)
if len(got) != n + 1 or any(x not in ("0", "1") for x in got[1:]):
    fail(f"cần đúng {n} số 0/1 sau YES")
x = [0] + [int(t) for t in got[1:]]
for i in range(m):
    a, b = inp[2 + 2 * i], inp[3 + 2 * i]
    va = x[abs(a)] == (1 if a > 0 else 0)
    vb = x[abs(b)] == (1 if b > 0 else 0)
    if not (va or vb):
        fail(f"yêu cầu thứ {i + 1} ({a} {b}) không thoả")
