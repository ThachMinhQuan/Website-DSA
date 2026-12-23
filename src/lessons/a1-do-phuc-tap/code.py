# A1. Độ phức tạp thuật toán: đếm cặp có tổng bằng S theo hai cách
import os
import sys

MAXV = 1000000


# Cách ngây thơ: thử mọi cặp i < j. Khoảng n(n-1)/2 phép so sánh: O(n^2).
def count_naive(a, S):
    n = len(a)
    ans = 0                               # @n-khoi-tao
    for i in range(n):                    # @n-vong-i
        for j in range(i + 1, n):         # @n-vong-j
            if a[i] + a[j] == S:          # @n-so-sanh
                ans += 1                  # @n-dem
    return ans                            # @n-tra-ve


# Cách nhanh: đi qua dãy một lần, cnt[v] = số phần tử bằng v đã gặp. O(n + MAXV).
def count_fast(a, S):
    cnt = [0] * (MAXV + 1)
    ans = 0                               # @f-khoi-tao
    for x in a:                           # @f-vong
        need = S - x                      # @f-can
        if 0 <= need <= MAXV:             # @f-tra
            ans += cnt[need]              # @f-cong
        cnt[x] += 1                       # @f-them
    return ans                            # @f-tra-ve


def main():
    # @file-io-begin
    if os.path.exists("TONGCAP.INP"):
        sys.stdin = open("TONGCAP.INP", "r")
        sys.stdout = open("TONGCAP.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    print(count_fast(a, S))               # @main


main()
