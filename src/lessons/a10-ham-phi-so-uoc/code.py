# A10. Hàm phi Euler, số ước, tổng ước: tính từ dạng phân tích thừa số nguyên tố
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("SOUOC.INP"):
        sys.stdin = open("SOUOC.INP", "r")
        sys.stdout = open("SOUOC.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        n = int(data[1 + k])
        # Bước 1: phân tích n = p1^e1 * p2^e2 * ... bằng thử chia (thử 2 rồi các số lẻ)
        f = []
        x = n
        d = 2
        while d * d <= x:                        # @tim-uoc
            if x % d == 0:
                e = 0
                while x % d == 0: x //= d; e += 1  # @chia
                f.append((d, e))
            d += 1 if d == 2 else 2
        if x > 1: f.append((x, 1))               # @con-lai
        # Bước 2: áp công thức, mỗi thừa số đóng góp một nhân tử
        phi, cnt, total = n, 1, 1                # @cong-thuc
        for p, e in f:
            phi = phi // p * (p - 1)             # @f-phi
            cnt *= e + 1                         # @f-dem
            total *= (p ** (e + 1) - 1) // (p - 1)  # @f-tong
        out.append(f"{phi} {cnt} {total}")       # @in-kq
    sys.stdout.write("\n".join(out) + "\n")


main()
