# K7. Hàng rào: n cọc (có thể trùng, thẳng hàng). Căng dây bao quanh mọi cọc: in số đỉnh của bao lồi
# (không tính điểm nằm giữa cạnh), các đỉnh theo chiều ngược kim đồng hồ bắt đầu từ điểm có x nhỏ nhất (y nhỏ nhất nếu hoà),
# rồi diện tích (dạng x hoặc x.5). Chuỗi đơn điệu (Andrew): sắp theo (x, y), dựng nửa dưới rồi nửa trên bằng ngăn xếp,
# bỏ đỉnh cuối khi ba điểm cuối không rẽ trái. O(n log n).
import os
import sys


def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])


def main():
    # @file-io-begin
    if os.path.exists("HANGRAO.INP"):
        sys.stdin = open("HANGRAO.INP", "r")
        sys.stdout = open("HANGRAO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = sorted(set(zip(map(int, data[1:2 * n + 1:2]), map(int, data[2:2 * n + 2:2]))))  # @sap-xep
    if len(p) == 1:
        h = p
    else:
        h = []
        for _ in range(2):  # lượt 0: nửa dưới, lượt 1: nửa trên
            start = len(h)
            for q in p:
                while len(h) >= start + 2 and cross(h[-2], h[-1], q) <= 0:
                    h.pop()  # @bo
                h.append(q)  # @them
            h.pop()  # @noi
            p.reverse()
    s2 = 0
    for i in range(len(h)):
        a, b = h[i], h[(i + 1) % len(h)]
        s2 += a[0] * b[1] - b[0] * a[1]
    out = [str(len(h))]  # @in
    out.extend(f"{x} {y}" for x, y in h)
    out.append(f"{s2 // 2}{'.5' if s2 % 2 else ''}")
    print("\n".join(out))


main()
