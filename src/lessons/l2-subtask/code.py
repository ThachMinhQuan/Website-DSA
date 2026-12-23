# L2. Ghép đôi: đếm số cặp i < j có a_i + a_j = S. Ba subtask, ba cách, chương trình tự chọn cách theo dữ liệu:
#   Cách 1 (subtask 1, n ≤ 2000): xét mọi cặp, O(n²).
#   Cách 2 (subtask 2, 0 ≤ a_i ≤ 10^6, 0 ≤ S ≤ 2·10^6): mảng đếm, O(n + giá trị lớn nhất).
#   Cách 3 (mọi subtask): sắp xếp rồi hai con trỏ, gom các giá trị bằng nhau, O(n log n).
import os
import sys


def cach1(a, S):
    ans = 0
    n = len(a)
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] + a[j] == S:
                ans += 1  # @cach1
    return ans


def cach2(a, S):
    cnt = [0] * 1000001
    ans = 0
    for x in a:
        need = S - x
        if 0 <= need <= 1000000:
            ans += cnt[need]  # @cach2
        cnt[x] += 1
    return ans


def cach3(a, S):
    b = sorted(a)
    ans = 0
    l, r = 0, len(b) - 1
    while l < r:
        s = b[l] + b[r]  # @cach3
        if s < S:
            l += 1
        elif s > S:
            r -= 1
        elif b[l] == b[r]:  # cả đoạn [l, r] bằng nhau: chọn 2 trong m
            m = r - l + 1
            ans += m * (m - 1) // 2
            break
        else:
            cl = cr = 1
            while b[l + cl] == b[l]:
                cl += 1
            while b[r - cr] == b[r]:
                cr += 1
            ans += cl * cr
            l += cl
            r -= cr
    return ans


def main():
    # @file-io-begin
    if os.path.exists("GHEPDOI.INP"):
        sys.stdin = open("GHEPDOI.INP", "r")
        sys.stdout = open("GHEPDOI.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, S = data[0], data[1]
    a = data[2:2 + n]
    small = 0 <= S <= 2000000 and all(0 <= x <= 1000000 for x in a)  # dữ liệu có thuộc subtask 2 không
    if n <= 2000:
        ans = cach1(a, S)  # @phan-loai
    elif small:
        ans = cach2(a, S)
    else:
        ans = cach3(a, S)
    print(ans)  # @in


main()
