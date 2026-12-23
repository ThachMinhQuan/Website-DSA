# A19. Tổng nhiều trò bốc sỏi: Grundy từng đống bằng mex, rồi XOR lại (định lý Sprague-Grundy)
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("BOCSOI.INP"):
        sys.stdin = open("BOCSOI.INP", "r")
        sys.stdout = open("BOCSOI.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    k = int(data[0])
    S = [int(v) for v in data[1:1 + k]]
    pos = 1 + k
    T = int(data[pos])
    pos += 1
    games = []
    for _ in range(T):
        m = int(data[pos])
        games.append([int(v) for v in data[pos + 1:pos + 1 + m]])
        pos += 1 + m
    max_a = max((a for heaps in games for a in heaps), default=0)
    # k = 0 là Nim thường: Grundy của đống a chính là a
    grundy = []
    if k > 0:
        grundy = [0] * (max_a + 1)
        for x in range(max_a + 1):                         # @g-dinh
            reach = {grundy[x - s] for s in S if s <= x}  # @g-ke
            m = 0
            while m in reach:                              # @g-mex
                m += 1
            grundy[x] = m                                  # @g-gan
    out = []
    for heaps in games:
        X = 0
        for a in heaps:
            X ^= grundy[a] if k > 0 else a                 # @xor
        out.append(f"AN {X}" if X else "BINH 0")           # @in-kq
    sys.stdout.write("\n".join(out) + "\n")


main()
