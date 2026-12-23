# F15. Cây phân đoạn không đệ quy (từ dưới lên): cùng kết quả, nhanh hơn nhiều trong Python.
# Lá của phần tử thứ i (đếm từ 0) nằm ở t[size + i]; nút k có hai con 2k và 2k + 1.
import os
import sys


def main():
    if os.path.exists("DOANSUM.INP"):
        sys.stdin = open("DOANSUM.INP", "r")
        sys.stdout = open("DOANSUM.OUT", "w")
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    size = n
    t = [0] * (2 * size)
    for i in range(n):
        t[size + i] = int(data[2 + i])
    for k in range(size - 1, 0, -1):
        t[k] = t[2 * k] + t[2 * k + 1]
    out = []
    p = 2 + n
    for _ in range(q):
        x, y = int(data[p + 1]), int(data[p + 2])
        if data[p] == b"1":
            k = size + x - 1          # gán a[x] = y
            t[k] = y
            k >>= 1
            while k:
                t[k] = t[2 * k] + t[2 * k + 1]
                k >>= 1
        else:
            lo, hi = x - 1 + size, y + size   # nửa mở [lo, hi)
            res = 0
            while lo < hi:
                if lo & 1:
                    res += t[lo]
                    lo += 1
                if hi & 1:
                    hi -= 1
                    res += t[hi]
                lo >>= 1
                hi >>= 1
            out.append(res)
        p += 3
    sys.stdout.write("\n".join(map(str, out)) + ("\n" if out else ""))


main()
