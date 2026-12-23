# Vét cạn: lặp xoá cặp ngoặc khớp liền nhau "()", "[]", "{}" cho tới khi không xoá được nữa.
# Vị trí lỗi: tiền tố dài nhất còn "mở rộng được" thành dãy đúng. Tiền tố t mở rộng được khi rút gọn xong
# chỉ còn ngoặc mở. Lỗi ở vị trí đầu tiên p mà tiền tố độ dài p không còn mở rộng được.
import sys


def reduce(t):
    while True:
        u = t.replace("()", "").replace("[]", "").replace("{}", "")
        if u == t:
            return t
        t = u


s = sys.stdin.read().split()[0]
n = len(s)
ans = None
for p in range(1, n + 1):
    r = reduce(s[:p])
    if any(c in ")]}" for c in r):
        ans = p
        break
if ans is None:
    ans = "DUNG" if reduce(s) == "" else n + 1
print(ans)
