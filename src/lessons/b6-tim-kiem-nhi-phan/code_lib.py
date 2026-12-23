# B6. Bản đi thi: dùng bisect của thư viện chuẩn
import os
import sys
from bisect import bisect_left, bisect_right


def main():
    if os.path.exists("TIMKIEM.INP"):
        sys.stdin = open("TIMKIEM.INP", "r")
        sys.stdout = open("TIMKIEM.OUT", "w")
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        pos = bisect_left(a, x)              # cận dưới
        cnt = bisect_right(a, x) - pos       # cận trên trừ cận dưới
        out.append(f"{pos + 1} {cnt}")
    sys.stdout.write("\n".join(out) + "\n")


main()
