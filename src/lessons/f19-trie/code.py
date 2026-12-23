# F19. Từ điển gợi ý: thêm từ, đếm số từ có một tiền tố cho trước, đếm số lần một từ đã được thêm.
# Trie: mỗi nút là một tiền tố, cạnh mang một chữ cái. ps[u] = số từ đi qua nút u (có tiền tố đó),
# en[u] = số từ kết thúc đúng tại u. Mọi thao tác O(độ dài từ).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("GOIY.INP"):
        sys.stdin = open("GOIY.INP", "r")
        sys.stdout = open("GOIY.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    nxt = [{}]  # nút 0 là gốc (tiền tố rỗng); nxt[u][chữ] = nút con
    ps = [0]
    en = [0]
    out = []
    for k in range(q):
        t, s = data[1 + 2 * k], data[2 + 2 * k]
        u = 0
        if t == b"1":
            for ch in s:
                v = nxt[u].get(ch)
                if v is None:
                    v = len(nxt)
                    nxt[u][ch] = v  # @tao
                    nxt.append({})
                    ps.append(0)
                    en.append(0)
                u = v
                ps[u] += 1  # @qua
            en[u] += 1  # @ket-thuc
        else:
            for ch in s:
                u = nxt[u].get(ch, 0)  # @di
                if not u:
                    break  # không có cạnh: không từ nào có tiền tố này
            if t == b"2": out.append(ps[u] if u else 0)  # @tien-to
            else: out.append(en[u] if u else 0)  # @dung-tu
    print("\n".join(map(str, out)))


main()
