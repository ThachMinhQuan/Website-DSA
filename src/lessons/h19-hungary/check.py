# Trình chấm PHANCONG: check.py <input> <expected> <output>
# Tổng phải bằng đáp án; dòng hai là một hoán vị của 1..n có tổng chi phí đúng bằng con số in ra.
import sys


def fail(msg):
    print(msg)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
try:
    g = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    fail("kết quả có ký tự không phải số")
n = inp[0]
a = [inp[1 + i * n: 1 + (i + 1) * n] for i in range(n)]
if not g or g[0] != int(exp[0]):
    fail(f"tổng phải là {exp[0]}")
job = g[1:]
if len(job) != n or sorted(job) != list(range(1, n + 1)):
    fail("dòng hai phải là một hoán vị của 1..n")
if sum(a[i][job[i] - 1] for i in range(n)) != g[0]:
    fail("tổng chi phí của cách giao khác con số in ra")
