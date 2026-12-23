# B16. Thuật toán Mo: đếm số giá trị khác nhau trong đoạn, trả lời offline mọi truy vấn
import os
import sys
from math import isqrt


def main():
    # @file-io-begin
    if os.path.exists("MO.INP"):
        sys.stdin = open("MO.INP", "r")
        sys.stdout = open("MO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    L = [int(data[2 + n + 2 * i]) - 1 for i in range(q)]
    R = [int(data[3 + n + 2 * i]) - 1 for i in range(q)]
    B = max(1, int(n / max(1, isqrt(q))))  # cỡ khối theo đầu trái

    # sắp theo (khối của l, r); khối lẻ cho r giảm dần để r không phải chạy ngược về đầu
    def key(i):
        b = L[i] // B
        return (b, -R[i] if b & 1 else R[i])

    order = sorted(range(q), key=key)  # @sap-xep
    cnt = [0] * (max(a) + 1)  # cnt[x] = số lần x xuất hiện trong cửa sổ hiện tại
    distinct = 0
    ans = [0] * q
    cur_l, cur_r = 0, -1  # cửa sổ rỗng
    # thêm/bớt viết thẳng trong vòng lặp (không gọi hàm) để Python chạy nhanh hơn
    for i in order:
        l, r = L[i], R[i]
        while cur_r < r:  # @mo-phai
            cur_r += 1
            x = a[cur_r]
            cnt[x] += 1
            if cnt[x] == 1:
                distinct += 1
        while cur_l > l:  # @mo-trai
            cur_l -= 1
            x = a[cur_l]
            cnt[x] += 1
            if cnt[x] == 1:
                distinct += 1
        while cur_r > r:  # @co-phai
            x = a[cur_r]
            cnt[x] -= 1
            if cnt[x] == 0:
                distinct -= 1
            cur_r -= 1
        while cur_l < l:  # @co-trai
            x = a[cur_l]
            cnt[x] -= 1
            if cnt[x] == 0:
                distinct -= 1
            cur_l += 1
        ans[i] = distinct  # @ghi
    sys.stdout.write("\n".join(map(str, ans)) + "\n")  # @in-kq


main()
