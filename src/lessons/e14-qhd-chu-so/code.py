# E14. Đếm số x trong [A, B] có tổng chữ số chia hết cho K.
# dem(N) = số x trong [0, N] thỏa mãn; đáp án dem(B) - dem(A - 1).
# Đi qua các chữ số của N từ trái sang. Tiền tố của x hoặc còn "bám" đúng tiền tố của N (cờ chặn trên),
# hoặc đã nhỏ hơn hẳn (tự do: các chữ số sau chọn 0..9 tùy ý).
import os
import sys


def dem(N, K):
    if N < 0:
        return 0
    fr = [0] * K  # fr[r] = số tiền tố tự do có tổng chữ số chia K dư r
    tight = 0  # tổng chữ số (mod K) của tiền tố bám chặn trên
    for ch in str(N):
        lim = int(ch)
        nf = [0] * K
        for r in range(K):
            if fr[r]:
                for d in range(10):
                    nf[(r + d) % K] += fr[r]  # @tu-do
        for d in range(lim):
            nf[(tight + d) % K] += 1  # @roi-chan
        tight = (tight + lim) % K  # @bam-chan
        fr = nf
    return fr[0] + (1 if tight == 0 else 0)  # @dem


def main():
    # @file-io-begin
    if os.path.exists("CHUSO.INP"):
        sys.stdin = open("CHUSO.INP", "r")
        sys.stdout = open("CHUSO.OUT", "w")
    # @file-io-end
    A, B, K = map(int, sys.stdin.read().split()[:3])
    print(dem(B, K) - dem(A - 1, K))  # @in-kq


main()
