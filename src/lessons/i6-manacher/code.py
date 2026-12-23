# I6. Gương: tìm đoạn con đối xứng dài nhất (lấy đoạn bắt đầu sớm nhất) và đếm mọi đoạn con đối xứng.
# Chèn '#' giữa các ký tự: t = #s0#s1#…#, mọi đoạn đối xứng của s thành đoạn đối xứng độ dài lẻ của t.
# p[i] = bán kính lớn nhất quanh tâm i trong t; đó cũng là độ dài đoạn đối xứng tương ứng trong s.
# Hộp [l, r]: đoạn đối xứng có r lớn nhất. Tâm i trong hộp có ảnh gương j = l + r − i, nên
# p[i] ≥ min(p[j], r − i); chỉ so thêm khi vượt r. Tổng O(n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("GUONG.INP"):
        sys.stdin = open("GUONG.INP", "r")
        sys.stdout = open("GUONG.OUT", "w")
    # @file-io-end
    s = sys.stdin.readline().strip()
    t = "#" + "#".join(s) + "#"
    m = len(t)
    p = [0] * m
    l, r = 0, -1  # hộp [l, r], lúc đầu rỗng
    cnt = 0
    best, best_start = 0, 0
    for i in range(m):
        k = 0
        if i <= r:
            k = min(p[l + r - i], r - i)  # @guong
        while i - k - 1 >= 0 and i + k + 1 < m and t[i - k - 1] == t[i + k + 1]:
            k += 1  # @mo-rong
        p[i] = k
        if i + k > r:
            l, r = i - k, i + k  # @hop
        cnt += (k + 1) // 2  # số đoạn đối xứng của s có tâm ở đây
        if k > best:
            best, best_start = k, (i - k) // 2
    print(best, best_start + 1)
    print(cnt)  # @in


main()
