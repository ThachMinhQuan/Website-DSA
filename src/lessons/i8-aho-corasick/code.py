# I8. Từ khoá: đếm số lần mỗi từ khoá xuất hiện trong văn bản T (được chồng nhau).
# Đưa mọi từ khoá vào một trie. Liên kết lùi fail[u] chỉ tới nút ứng với hậu tố thật dài nhất
# của xâu(u) cũng có trong trie. Đi văn bản một lượt trên trie: thiếu cạnh thì lùi theo fail.
# cnt[u] = số lần dừng ở u; một lần dừng ở u cũng là một lần xuất hiện của mọi nút trên chuỗi fail,
# nên cộng dồn cnt từ nút sâu về fail theo thứ tự BFS ngược. Tổng O(L + |T|), L = tổng độ dài từ khoá.
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("TUKHOA.INP"):
        sys.stdin = open("TUKHOA.INP", "r")
        sys.stdout = open("TUKHOA.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    k = int(data[0])
    ch = [{}]  # ch[u][c] = nút con theo ký tự c
    end_node = []
    for p in range(k):
        u = 0
        for c in data[1 + p]:
            v = ch[u].get(c)
            if v is None:
                v = len(ch)  # @chen
                ch[u][c] = v
                ch.append({})
            u = v
        end_node.append(u)
    m = len(ch)
    fail = [0] * m
    order = []
    q = deque([0])
    while q:
        u = q.popleft()
        order.append(u)
        for c, v in sorted(ch[u].items()):
            if u != 0:
                f = fail[u]
                while f != 0 and c not in ch[f]:
                    f = fail[f]
                fail[v] = ch[f].get(c, 0)  # @lien-ket
            q.append(v)
    t = data[1 + k]
    cnt = [0] * m
    cur = 0
    for c in t:
        while cur != 0 and c not in ch[cur]:
            cur = fail[cur]  # @lui
        cur = ch[cur].get(c, 0)
        cnt[cur] += 1  # @di
    for i in range(m - 1, 0, -1):
        u = order[i]
        cnt[fail[u]] += cnt[u]  # @don
    print("\n".join(str(cnt[end_node[p]]) for p in range(k)))  # @in


main()
