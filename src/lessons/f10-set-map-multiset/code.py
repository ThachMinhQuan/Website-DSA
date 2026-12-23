# F10. Kho hàng: dict đếm số thùng theo khối lượng, cộng danh sách khoá sắp tăng cho câu hỏi cận dưới.
# Python không có map có thứ tự như C++: bisect tìm cận dưới O(log n), nhưng chèn hoặc xoá một khoá
# trong danh sách tốn O(số khoá). Đủ nhanh với q <= 5·10^4; C++ dùng map được O(log n) mọi thao tác.
import bisect
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("KHOHANG.INP"):
        sys.stdin = open("KHOHANG.INP", "r")
        sys.stdout = open("KHOHANG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    cnt = {}    # khối lượng -> số thùng; chỉ giữ khối lượng còn ít nhất 1 thùng
    keys = []   # các khối lượng đang có, sắp tăng
    total = 0   # tổng số thùng
    out = []
    for k in range(q):
        t, x = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        if t == 1:
            if x not in cnt:
                bisect.insort(keys, x)
            cnt[x] = cnt.get(x, 0) + 1  # @them
            total += 1
        elif t == 2:
            c = cnt.get(x, 0)  # @tim
            if c == 0:
                continue  # không có thùng nào nặng x
            cnt[x] = c - 1  # @bot
            total -= 1
            # hết thùng thì xoá hẳn khoá, để cận dưới không trả về khối lượng đã hết
            if c == 1:
                del cnt[x]
                keys.pop(bisect.bisect_left(keys, x))  # @xoa
        elif t == 3:
            i = bisect.bisect_left(keys, x)  # @can-duoi
            out.append(str(keys[i] if i < len(keys) else -1))
        else:
            out.append(str(cnt.get(x, 0)))  # @dem
    out.append(f"{len(cnt)} {total}")  # @in-kq
    print("\n".join(out))


main()
