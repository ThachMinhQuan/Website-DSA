# F8. Cây tìm kiếm nhị phân (BST): mọi khoá cây con trái < khoá nút < mọi khoá cây con phải.
# Tìm, thêm, xoá đều đi một đường từ gốc xuống: O(chiều cao). Xoá nút có hai con: chép khoá của
# nút kế tiếp (nhỏ nhất cây con phải) lên rồi xoá nút kế tiếp, nút này có nhiều nhất một con.
# ch[u][0] là con trái, ch[u][1] là con phải. Nút 0 là nút giả có khoá -vô cùng, gốc thật là ch[0][1]:
# nhờ vậy gốc cũng có "cha" và không phải xét riêng.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("BST.INP"):
        sys.stdin = open("BST.INP", "r")
        sys.stdout = open("BST.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    key = [0] * (q + 1)
    key[0] = -(10**19)
    ch = [[0, 0] for _ in range(q + 1)]
    cnt = 0
    out = []
    for k in range(q):
        t, x = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        # tìm x từ gốc: u là nút chứa x (0 nếu không có), p là nút cuối cùng đi qua, d là độ sâu
        p, u, d = 0, ch[0][1], 0
        while u and key[u] != x: p, u, d = u, ch[u][x > key[u]], d + 1  # @di
        if t == 1:
            if u:
                continue  # đã có
            cnt += 1
            key[cnt] = x
            ch[p][x > key[p]] = cnt  # @them
        elif t == 2:
            if not u:
                continue  # không có
            if ch[u][0] and ch[u][1]:
                sp, s = u, ch[u][1]
                while ch[s][0]: sp, s = s, ch[s][0]  # @tim-ke
                key[u], u, p = key[s], s, sp  # @thay
            # u có nhiều nhất một con: nối thẳng con đó (hoặc 0) vào chỗ của u
            ch[p][ch[p][1] == u] = ch[u][0] or ch[u][1]  # @xoa
        else:
            out.append(str(d if u else -1))  # @do-sau
    # in thứ tự trước bằng ngăn xếp
    pre = []
    st = [ch[0][1]] if ch[0][1] else []
    while st:
        u = st.pop()
        pre.append(key[u])
        if ch[u][1]:
            st.append(ch[u][1])
        if ch[u][0]:
            st.append(ch[u][0])
    out.append(" ".join(map(str, pre)) if pre else "EMPTY")  # @in-kq
    print("\n".join(out))


main()
