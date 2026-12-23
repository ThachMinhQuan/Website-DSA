# Vét cạn: giữ danh sách đã sắp xếp.
import bisect
import sys

data = list(map(int, sys.stdin.read().split()))
q = data[0]
arr = []
out = []
for j in range(q):
    t, x = data[1 + 2 * j], data[2 + 2 * j]
    if t == 1:
        bisect.insort(arr, x)
    elif t == 2:
        i = bisect.bisect_left(arr, x)
        if i < len(arr) and arr[i] == x:
            arr.pop(i)
    else:
        out.append(arr[x - 1] if x <= len(arr) else -1)
print("\n".join(map(str, out)))
