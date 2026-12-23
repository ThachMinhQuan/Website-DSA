# F6. Hàng đợi ưu tiên bằng heap nhị phân (min-heap) tự cài trên mảng, đánh số từ 1:
# nút i có con 2i, 2i+1 và cha i/2; cha luôn <= con nên gốc heap[1] là nhỏ nhất.
# Thêm: đặt ở cuối rồi vun lên. Lấy: đưa phần tử cuối lên gốc rồi vun xuống. Mỗi thao tác O(log n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("UUTIEN.INP"):
        sys.stdin = open("UUTIEN.INP", "r")
        sys.stdout = open("UUTIEN.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    heap = [0] * (q + 1)
    sz = 0
    out = []
    pos = 1
    for _ in range(q):
        t = data[pos]
        pos += 1
        if t == b"1":
            x = int(data[pos])
            pos += 1
            sz += 1
            heap[sz] = x  # @them
            i = sz
            while i > 1 and heap[i >> 1] > heap[i]: heap[i >> 1], heap[i] = heap[i], heap[i >> 1]; i >>= 1  # @vun-len
        elif sz == 0:
            out.append("EMPTY")  # @rong
        elif t == b"3":
            out.append(str(heap[1]))  # @xem
        else:
            out.append(str(heap[1]))
            heap[1] = heap[sz]; sz -= 1  # @lay
            i = 1
            while True:
                c = 2 * i
                if c > sz:
                    break
                if c + 1 <= sz and heap[c + 1] < heap[c]: c += 1  # @chon-con
                if heap[i] <= heap[c]:
                    break
                heap[i], heap[c] = heap[c], heap[i]; i = c  # @vun-xuong
    out.append(str(sz))  # @in-kq
    print("\n".join(out))


main()
