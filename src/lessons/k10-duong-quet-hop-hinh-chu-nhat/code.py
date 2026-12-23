# K10. Phủ bạt: n tấm bạt hình chữ nhật cạnh song song trục, có thể chồng nhau. Tính diện tích phần sân được phủ.
# Đường quét thẳng đứng chạy từ trái sang phải. Mỗi cạnh trái là sự kiện +1, cạnh phải là −1 trên đoạn [y1, y2).
# Giữa hai sự kiện liên tiếp, phần bị phủ = (độ dài phủ trên đường quét) × (khoảng cách x).
# Độ dài phủ lấy từ cây phân đoạn trên các y đã nén: cnt = số tấm phủ trọn nút, length = độ dài bị phủ trong nút.
import os
import sys
from bisect import bisect_left


def main():
    # @file-io-begin
    if os.path.exists("PHUBAT.INP"):
        sys.stdin = open("PHUBAT.INP", "r")
        sys.stdout = open("PHUBAT.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    ev = []
    ys = []
    for i in range(n):
        x1, y1, x2, y2 = data[1 + 4 * i: 5 + 4 * i]
        ev.append((x1, 1, y1, y2))  # @su-kien
        ev.append((x2, -1, y1, y2))
        ys.append(y1)
        ys.append(y2)
    ev.sort()
    ys = sorted(set(ys))
    m = len(ys)
    cnt = [0] * (4 * m)
    length = [0] * (4 * m)

    def update(node, l, r, ql, qr, v):  # nút giữ đoạn [ys[l], ys[r])
        if qr <= l or r <= ql:
            return
        if ql <= l and r <= qr:
            cnt[node] += v
        else:
            mid = (l + r) // 2
            update(2 * node, l, mid, ql, qr, v)
            update(2 * node + 1, mid, r, ql, qr, v)
        if cnt[node] > 0:
            length[node] = ys[r] - ys[l]
        elif r - l == 1:
            length[node] = 0
        else:
            length[node] = length[2 * node] + length[2 * node + 1]

    area = 0
    prev_x = ev[0][0]
    for x, t, y1, y2 in ev:
        area += length[1] * (x - prev_x)  # @quet
        prev_x = x
        update(1, 0, m - 1, bisect_left(ys, y1), bisect_left(ys, y2), t)  # @cap-nhat
    print(area)  # @in


main()
