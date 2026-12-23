# F9. Cây AVL: cây tìm kiếm nhị phân mà ở mọi nút, chiều cao hai cây con chênh nhau không quá 1.
# Sau khi thêm, đi ngược từ nút mới lên gốc: cập nhật chiều cao, nút nào lệch 2 thì xoay.
# Chiều cao luôn O(log n) nên mỗi thao tác O(log n), kể cả khi khoá được thêm theo thứ tự tăng dần.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("AVL.INP"):
        sys.stdin = open("AVL.INP", "r")
        sys.stdout = open("AVL.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    key = [0] * (q + 1)
    ch = [[0, 0] for _ in range(q + 1)]
    ht = [0] * (q + 1)  # ht[0] = 0: cây rỗng cao 0

    def pull(u):
        ht[u] = 1 + max(ht[ch[u][0]], ht[ch[u][1]])

    # xoay: kéo con phía d của u lên làm gốc cây con, u xuống làm con phía còn lại; trả về gốc mới
    def rotate(u, d):
        v = ch[u][d]
        ch[u][d] = ch[v][1 - d]
        ch[v][1 - d] = u
        pull(u)
        pull(v)
        return v

    # cân bằng lại nút u khi hai cây con đã là AVL; trả về gốc mới của cây con
    def balance(u):
        pull(u)  # @cao
        bf = ht[ch[u][0]] - ht[ch[u][1]]
        if -2 < bf < 2:
            return u
        d = 0 if bf > 0 else 1  # phía cao hơn
        v = ch[u][d]
        # lệch gấp khúc (cháu cao nằm phía trong): xoay con trước để thành lệch thẳng
        if ht[ch[v][1 - d]] > ht[ch[v][d]]: ch[u][d] = rotate(v, 1 - d)  # @xoay-kep
        return rotate(u, d)  # @xoay-don

    cnt = 0
    root = 0
    out = []
    for k in range(q):
        t, x = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        path = []
        u, d = root, 0
        while u and key[u] != x: path.append(u); u = ch[u][x > key[u]]; d += 1  # @di
        if t == 1:
            if u:
                continue  # đã có
            cnt += 1
            key[cnt] = x
            ht[cnt] = 1
            u = cnt  # @gan
            # đi ngược lên: gắn cây con (đã cân bằng) vào cha rồi cân bằng cha
            for p in reversed(path):
                ch[p][x > key[p]] = u
                u = balance(p)
            root = u
        else:
            out.append(str(d if u else -1))  # @do-sau
    out.append(str(ht[root]))  # @in-kq
    # thứ tự trước bằng ngăn xếp
    pre = []
    st = [root] if root else []
    while st:
        u = st.pop()
        pre.append(key[u])
        if ch[u][1]:
            st.append(ch[u][1])
        if ch[u][0]:
            st.append(ch[u][0])
    out.append(" ".join(map(str, pre)) if pre else "EMPTY")
    print("\n".join(out))


main()
