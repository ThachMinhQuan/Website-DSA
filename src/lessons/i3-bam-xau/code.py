# I3. So đoạn: trả lời q câu hỏi "đoạn s[l1..r1] có giống hệt đoạn s[l2..r2] không?".
# Băm đa thức: h[i] = mã của i ký tự đầu, coi xâu là một số viết trong hệ cơ số B, lấy dư cho M.
# Mã một đoạn tính O(1) từ hai mã tiền tố: h[r] − h[l] · B^(r−l). Dùng hai mô-đun để xác suất
# hai đoạn khác nhau trùng mã (va chạm) gần như bằng 0. Tổng O(n + q).
import os
import sys

M1, M2, B = 1000000007, 998244353, 131


def get_hash(h, p, M, l, r):
    # mã của đoạn [l, r) (chỉ số từ 0, không lấy r)
    return (h[r] - h[l] * p[r - l]) % M  # @doan


def main():
    # @file-io-begin
    if os.path.exists("SOSANH.INP"):
        sys.stdin = open("SOSANH.INP", "r")
        sys.stdout = open("SOSANH.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    q = int(data[1])
    n = len(s)
    h1 = [0] * (n + 1)
    h2 = [0] * (n + 1)
    p1 = [1] * (n + 1)
    p2 = [1] * (n + 1)
    for i in range(n):
        c = ord(s[i]) - 96  # mã ký tự từ 1, không dùng 0
        p1[i + 1] = p1[i] * B % M1
        p2[i + 1] = p2[i] * B % M2
        h1[i + 1] = (h1[i] * B + c) % M1  # @tien-to
        h2[i + 1] = (h2[i] * B + c) % M2
    out = []
    pos = 2
    for _ in range(q):
        l1, r1, l2, r2 = map(int, data[pos:pos + 4])
        pos += 4
        same = False
        if r1 - l1 == r2 - l2:  # @so
            same = (get_hash(h1, p1, M1, l1 - 1, r1) == get_hash(h1, p1, M1, l2 - 1, r2)
                    and get_hash(h2, p2, M2, l1 - 1, r1) == get_hash(h2, p2, M2, l2 - 1, r2))
        out.append("YES" if same else "NO")  # @in
    print("\n".join(out))


main()
