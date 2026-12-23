# G4. Ảnh vệ tinh: đếm đảo và diện tích đảo lớn nhất, nối theo 4 hướng và theo 8 hướng.
# Lưới được bọc thêm một viền nước và trải thành mảng một chiều: ô (i, j) là i·W + j,
# hàng xóm là i ± W, i ± 1 (và các góc i ± W ± 1), không cần kiểm tra tràn biên.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("VETINH.INP"):
        sys.stdin = open("VETINH.INP", "r")
        sys.stdout = open("VETINH.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    r, c = int(data[0]), int(data[1])
    W = c + 2
    N = (r + 2) * W
    land = bytearray(N)
    for i in range(1, r + 1):
        row = data[1 + i]
        for j in range(c):
            if row[j] == 35:  # mã của '#'
                land[i * W + j + 1] = 1
    off = (-W, W, -1, 1, -W - 1, -W + 1, W - 1, W + 1)

    def count_islands(dirs):
        # đếm số đảo và diện tích lớn nhất khi chỉ nối qua `dirs` hướng đầu tiên của off
        seen = bytearray(N)
        ds = off[:dirs]
        cnt = best = 0
        for s in range(N):
            if not land[s] or seen[s]:
                continue
            cnt += 1  # @vung-moi
            seen[s] = 1
            q = [s]
            head = 0
            while head < len(q):
                u = q[head]  # @lay
                head += 1
                for d in ds:
                    v = u + d
                    if land[v] and not seen[v]:
                        seen[v] = 1  # @loang
                        q.append(v)
            best = max(best, len(q))  # @dien-tich
        return cnt, best

    c4, b4 = count_islands(4)
    c8, b8 = count_islands(8)
    print(f"{c4} {b4}\n{c8} {b8}")  # @in


main()
