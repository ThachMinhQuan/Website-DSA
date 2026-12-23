# Vét cạn CONGTROI: từ mỗi đảo đi tới khi gặp lại đảo đã ghé, đếm số đảo khác nhau.
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
f = [0] + data[1:n + 1]
out = []
for s in range(1, n + 1):
    seen = set()
    x = s
    while x not in seen:
        seen.add(x)
        x = f[x]
    out.append(len(seen))
print(" ".join(map(str, out)))
