# I10. Tra cứu: dựng automat hậu tố của s; in số trạng thái (kể cả gốc), số xâu con khác nhau,
# rồi với mỗi truy vấn p in số lần p xuất hiện trong s.
# Mỗi trạng thái là một lớp xâu con có cùng tập vị trí kết thúc (endpos); len = xâu dài nhất của lớp,
# link = trạng thái của hậu tố dài nhất thuộc lớp khác. Thêm từng ký tự: tạo trạng thái mới, nối cạnh
# từ các hậu tố chưa có cạnh, và tách (clone) trạng thái q khi q chứa cả xâu dài hơn len[p] + 1.
# Tối đa 2n trạng thái; số lần xuất hiện = số vị trí kết thúc, cộng dồn theo link từ dài đến ngắn.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TRACUU.INP"):
        sys.stdin = open("TRACUU.INP", "r")
        sys.stdout = open("TRACUU.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    s = data[0]
    length = [0]
    link = [-1]
    cnt = [0]
    nxt = [{}]  # gốc: xâu rỗng
    last = 0
    for c in s:
        cur = len(length)  # @tao
        length.append(length[last] + 1)
        link.append(-1)
        cnt.append(1)
        nxt.append({})
        p = last
        while p != -1 and c not in nxt[p]:
            nxt[p][c] = cur  # @noi
            p = link[p]
        if p == -1:
            link[cur] = 0
        else:
            q = nxt[p][c]
            if length[p] + 1 == length[q]:
                link[cur] = q  # @lien-ket
            else:
                clone = len(length)  # @tach
                length.append(length[p] + 1)
                link.append(link[q])
                cnt.append(0)
                nxt.append(dict(nxt[q]))
                while p != -1 and nxt[p].get(c) == q:
                    nxt[p][c] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        last = cur
    m = len(length)
    # sắp trạng thái theo len giảm dần, cộng số lần kết thúc lên link
    order = sorted(range(m), key=length.__getitem__)
    distinct = 0
    for i in range(m - 1, 0, -1):
        v = order[i]
        cnt[link[v]] += cnt[v]  # @dem
        distinct += length[v] - length[link[v]]
    out = [str(m), str(distinct)]
    q = int(data[1])
    for k in range(q):
        v = 0
        for c in data[2 + k]:
            v = nxt[v].get(c, -1)  # @tra
            if v == -1:
                break
        out.append(str(0 if v == -1 else cnt[v]))  # @in
    print("\n".join(out))


main()
