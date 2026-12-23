# B17. Tìm kiếm nhị phân song song: ngày sớm nhất mỗi cây nhận đủ nước
# Mỗi vòng, mọi cây cùng thu hẹp khoảng [lo, hi] một nửa bằng MỘT lần quét các ngày.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TUOICAY.INP"):
        sys.stdin = open("TUOICAY.INP", "r")
        sys.stdout = open("TUOICAY.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    need = [0] + list(map(int, data[2:2 + n]))
    L = [0] * (m + 1)
    R = [0] * (m + 1)
    V = [0] * (m + 1)
    pos = 2 + n
    for t in range(1, m + 1):
        L[t], R[t], V[t] = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
    # đáp án của cây i nằm trong [lo, hi]; hi = m + 1 nghĩa là "không bao giờ đủ"
    lo = [1] * (n + 1)
    hi = [m + 1] * (n + 1)
    size = n + 1
    while True:
        at_day = [[] for _ in range(m + 1)]
        changed = False
        for i in range(1, n + 1):
            if lo[i] < hi[i]:
                at_day[(lo[i] + hi[i]) // 2].append(i)  # @chia-giua
                changed = True
        if not changed:
            break
        fen = [0] * (n + 2)  # @dat-lai
        # Fenwick trên mảng hiệu: cộng đoạn = cộng hai điểm, giá trị một điểm = tổng tiền tố
        for t in range(1, m + 1):
            v = V[t]
            j = L[t]
            while j <= size:  # @tuoi
                fen[j] += v
                j += j & -j
            j = R[t] + 1
            while j <= size:
                fen[j] -= v
                j += j & -j
            for i in at_day[t]:
                s = 0
                j = i
                while j > 0:
                    s += fen[j]
                    j -= j & -j
                if s >= need[i]:
                    hi[i] = t  # @dat
                else:
                    lo[i] = t + 1  # @khong-dat
    print(" ".join(str(lo[i] if lo[i] <= m else -1) for i in range(1, n + 1)))  # @in-kq


main()
