# Vét cạn: thử mọi cách chọn hai cây để ghép ở mỗi bước (không tham lam), lấy tổng nhỏ nhất.
import sys
from functools import lru_cache

data = sys.stdin.read().split()
n = int(data[0])
f = tuple(sorted(int(x) for x in data[1 : 1 + n]))


@lru_cache(maxsize=None)
def best(ws):
    if len(ws) <= 1:
        return 0
    res = None
    for i in range(len(ws)):
        for j in range(i + 1, len(ws)):
            rest = list(ws[:i] + ws[i + 1 : j] + ws[j + 1 :]) + [ws[i] + ws[j]]
            v = ws[i] + ws[j] + best(tuple(sorted(rest)))
            res = v if res is None else min(res, v)
    return res


print(best(f))
