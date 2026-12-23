# A4. Sàng Eratosthenes: đánh dấu mọi số nguyên tố <= n, rồi đếm cộng dồn để trả lời truy vấn
import os
import sys
from itertools import accumulate


def main():
    # @file-io-begin
    if os.path.exists("SANG.INP"):
        sys.stdin = open("SANG.INP", "r")
        sys.stdout = open("SANG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # is_prime[v] = 1 nếu v chưa bị gạch
    is_prime = bytearray([1]) * (n + 1)          # @khoi-tao
    is_prime[0] = 0
    if n >= 1: is_prime[1] = 0
    i = 2
    while i * i <= n:                            # @vong-i
        if is_prime[i]:                          # @la-nt
            # gạch i*i, i*i + i, ... trong một lệnh gán lát cắt (chạy bằng C bên trong)
            is_prime[i * i::i] = bytes(len(range(i * i, n + 1, i)))  # @vong-j @gach
        i += 1
    cnt = list(accumulate(is_prime))             # @dem
    out = [str(cnt[int(x)]) for x in data[2:2 + q]]  # @tra-loi
    sys.stdout.write("\n".join(out) + "\n")


main()
