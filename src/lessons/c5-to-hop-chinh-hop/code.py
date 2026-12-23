# C5. Sinh tổ hợp, chỉnh hợp, có lặp và không lặp bằng một hàm quay lui
# t = 1: tổ hợp chập k (tăng ngặt)      t = 2: tổ hợp lặp (không giảm)
# t = 3: chỉnh hợp không lặp (khác nhau) t = 4: chỉnh hợp lặp (tùy ý)
import os
import sys

out = []


def gen(pos, a, used, n, k, t):
    if pos == k:
        out.append(" ".join(map(str, a)))  # @in-day
        return
    # tổ hợp: phần tử sau không nhỏ hơn phần tử trước (t = 1 còn phải lớn hơn hẳn)
    lo = a[pos - 1] + (1 if t == 1 else 0) if (t <= 2 and pos > 0) else 1  # @bat-dau
    # t = 1: chừa đủ chỗ cho k − pos − 1 phần tử lớn hơn phía sau
    hi = n - (k - pos - 1) if t == 1 else n
    for v in range(lo, hi + 1):
        if t == 3 and used[v]:
            continue  # @bo-qua
        a[pos] = v  # @chon
        used[v] = True
        gen(pos + 1, a, used, n, k, t)
        used[v] = False  # @tra-lai


def main():
    # @file-io-begin
    if os.path.exists("TOHOP.INP"):
        sys.stdin = open("TOHOP.INP", "r")
        sys.stdout = open("TOHOP.OUT", "w")
    # @file-io-end
    n, k, t = map(int, sys.stdin.read().split()[:3])
    gen(0, [0] * k, [False] * (n + 1), n, k, t)
    sys.stdout.write(str(len(out)) + "\n" + "".join(s + "\n" for s in out))  # @in-kq


main()
