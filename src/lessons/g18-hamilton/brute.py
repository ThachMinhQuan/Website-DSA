# Vét cạn THAMQUAN: duyệt hoán vị theo thứ tự từ điển, in hoán vị đầu tiên mà hai đỉnh liền nhau luôn kề nhau.
import itertools
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = set()
for i in range(m):
    u, v = data[2 + 2 * i], data[3 + 2 * i]
    adj.add((u, v))
    adj.add((v, u))
for p in itertools.permutations(range(1, n + 1)):
    if all((p[i], p[i + 1]) in adj for i in range(n - 1)):
        print("YES")
        print(" ".join(map(str, p)))
        break
else:
    print("NO")
