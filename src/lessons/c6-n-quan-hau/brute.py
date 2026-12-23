# Vét cạn cho HAU: thử mọi hoán vị (mỗi hàng một cột khác nhau) theo thứ tự từ điển.
import sys
from itertools import permutations

data = sys.stdin.read().split()
n = int(data[0])
board = data[1:1 + n]
cnt = 0
first = None
for p in permutations(range(n)):
    ok = all(board[r][p[r]] != '#' for r in range(n))
    if ok:
        for i in range(n):
            for j in range(i + 1, n):
                if abs(p[i] - p[j]) == j - i:
                    ok = False
                    break
            if not ok:
                break
    if ok:
        cnt += 1
        if first is None:
            first = p
print(cnt)
if cnt:
    print(" ".join(str(c + 1) for c in first))
