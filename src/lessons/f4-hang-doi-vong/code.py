# F4. Hàng đợi hai đầu cài bằng mảng vòng K ô: head là ô của phần tử đầu, sz là số phần tử.
# Phần tử thứ t (tính từ 0) nằm ở ô (head + t) mod K. Đi quá cuối mảng thì quay về ô 0. Mỗi thao tác O(1).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HANGVONG.INP"):
        sys.stdin = open("HANGVONG.INP", "r")
        sys.stdout = open("HANGVONG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    K, q = int(data[0]), int(data[1])
    buf = [0] * K
    head = sz = 0
    out = []
    pos = 2
    for _ in range(q):
        t = int(data[pos])
        pos += 1
        x = 0
        if t <= 2:
            x = int(data[pos])
            pos += 1
        if t <= 2 and sz == K: out.append("FULL"); continue  # @day
        if t >= 3 and sz == 0: out.append("EMPTY"); continue  # @rong
        if t == 1: buf[(head + sz) % K] = x; sz += 1  # @them-sau
        elif t == 2: head = (head - 1) % K; buf[head] = x; sz += 1  # @them-truoc
        elif t == 3: out.append(str(buf[head])); head = (head + 1) % K; sz -= 1  # @lay-truoc
        else: out.append(str(buf[(head + sz - 1) % K])); sz -= 1  # @lay-sau
    out.append(str(sz))  # @in-kq
    print("\n".join(out))


main()
