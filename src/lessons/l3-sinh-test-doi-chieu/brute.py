# Đối chiếu TIMLOI: sinh lại đúng dãy test, đáp án đúng tính bằng O(n³) (cộng lại từng đoạn),
# lời giải lỗi viết lại theo định nghĩa: max(0, tổng đoạn lớn nhất), vì best = 0 không bao giờ giảm.
import sys

seed, R, nmax, lo, hi = map(int, sys.stdin.read().split())
x = seed


def rnd(a, b):
    global x
    x = (1103515245 * x + 12345) & 0x7FFFFFFF
    return a + x % (b - a + 1)


for t in range(1, R + 1):
    n = rnd(1, nmax)
    a = [rnd(lo, hi) for _ in range(n)]
    good = max(sum(a[i:j + 1]) for i in range(n) for j in range(i, n))
    bad = max(good, 0)
    if good != bad:
        print(t)
        print(n)
        print(" ".join(map(str, a)))
        print(good, bad)
        break
else:
    print("KHONG")
