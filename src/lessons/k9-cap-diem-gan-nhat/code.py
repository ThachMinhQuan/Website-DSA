# K9. Trạm phát gần nhau: n trạm (có thể trùng vị trí). In bình phương khoảng cách nhỏ nhất giữa hai trạm khác nhau.
# Chia để trị: sắp theo x, chia đôi theo đường thẳng đứng x = midx, giải hai nửa được best.
# Cặp cắt ngang đường chia chỉ cần xét trong dải |x − midx| < d (d = √best), các điểm trong dải sắp theo y,
# mỗi điểm chỉ so với vài điểm ngay trước nó có hiệu y < d. Trộn theo y khi trả về để không phải sắp lại: O(n log n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TRAMPHAT.INP"):
        sys.stdin = open("TRAMPHAT.INP", "r")
        sys.stdout = open("TRAMPHAT.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = sorted(zip(map(int, data[1:2 * n + 1:2]), map(int, data[2:2 * n + 2:2])))
    best = [float("inf")]

    def solve(a):  # a sắp theo x; trả về danh sách sắp theo y
        k = len(a)
        if k <= 3:
            for i in range(k):
                for j in range(i + 1, k):
                    dx, dy = a[i][0] - a[j][0], a[i][1] - a[j][1]
                    if dx * dx + dy * dy < best[0]:
                        best[0] = dx * dx + dy * dy  # @co-so
            return sorted(a, key=lambda t: t[1])
        m = k // 2
        midx = a[m][0]  # @chia
        L = solve(a[:m])
        R = solve(a[m:])
        merged = []  # @tron
        i = j = 0
        while i < len(L) and j < len(R):
            if R[j][1] < L[i][1]:
                merged.append(R[j])
                j += 1
            else:
                merged.append(L[i])
                i += 1
        merged.extend(L[i:])
        merged.extend(R[j:])
        strip = []
        for q in merged:
            dx = q[0] - midx
            if dx * dx >= best[0]:
                continue
            for s in reversed(strip):
                dy = q[1] - s[1]
                if dy * dy >= best[0]:
                    break
                ex = q[0] - s[0]
                if ex * ex + dy * dy < best[0]:
                    best[0] = ex * ex + dy * dy  # @dai
            strip.append(q)
        return merged

    solve(p)
    print(best[0])  # @in


main()
