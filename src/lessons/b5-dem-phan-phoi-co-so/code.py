# B5. Sắp xếp theo cơ số (radix sort, LSD): 3 lượt đếm phân phối ổn định theo từng "chữ số" cơ số 1000
import os
import sys


def counting_pass(a, exp, base):
    # Một lượt đếm phân phối ổn định theo chữ số d(v) = (v // exp) % base
    digits = [(v // exp) % base for v in a]
    cnt = [0] * (base + 1)
    for d in digits:
        cnt[d + 1] += 1                        # @dem
    for d in range(base):
        cnt[d + 1] += cnt[d]                   # @cong-don
    # cnt[d] = số phần tử có chữ số nhỏ hơn d = vị trí đầu tiên của nhóm d
    out = [0] * len(a)
    for v, d in zip(a, digits):
        out[cnt[d]] = v                        # @dat
        cnt[d] += 1
    return out


def radix_sort(a):
    exp = 1
    while exp < 10**9:                         # @luot
        a = counting_pass(a, exp, 1000)        # @doi-mang
        exp *= 1000
    return a


def main():
    # @file-io-begin
    if os.path.exists("COSO.INP"):
        sys.stdin = open("COSO.INP", "r")
        sys.stdout = open("COSO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    print(" ".join(map(str, radix_sort(a))))   # @in-kq


main()
