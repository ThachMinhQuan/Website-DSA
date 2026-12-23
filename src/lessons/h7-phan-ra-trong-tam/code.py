# H7. Cặp đèn: đếm số cặp đỉnh (u < v) có khoảng cách đúng K trên cây, bằng phân rã trọng tâm.
# Lấy trọng tâm c của thành phần hiện tại: mọi đường đi hoặc qua c, hoặc nằm trọn trong một mảnh sau khi gỡ c.
# Đường qua c: duyệt lần lượt từng mảnh, với đỉnh ở độ sâu d ghép với cnt[K − d] (số đỉnh đã gặp ở độ sâu K − d
# trong các mảnh trước, cnt[0] = 1 là chính c), rồi mới thêm độ sâu của mảnh vào cnt. Sau đó gỡ c, làm tiếp từng mảnh.
# Mỗi mảnh có cỡ ≤ một nửa, nên mỗi đỉnh nằm trong O(log n) tầng: tổng O(n log n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CAPDEN.INP"):
        sys.stdin = open("CAPDEN.INP", "r")
        sys.stdout = open("CAPDEN.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, K = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        adj[u].append(v)
        adj[v].append(u)
    removed = [False] * (n + 1)
    par = [0] * (n + 1)
    sz = [0] * (n + 1)
    dep = [0] * (n + 1)
    ans = 0
    todo = [1]  # mỗi phần tử: một đỉnh của một thành phần chưa xử lý
    while todo:
        r = todo.pop()
        # BFS lấy thành phần chứa r, tính cỡ cây con (gốc r)
        comp = [r]
        par[r] = 0
        for x in comp:
            px = par[x]
            for w in adj[x]:
                if not removed[w] and w != px:
                    par[w] = x
                    comp.append(w)
        tot = len(comp)
        for x in comp:
            sz[x] = 1
        for i in range(tot - 1, 0, -1):
            sz[par[comp[i]]] += sz[comp[i]]
        c = r
        for x in comp:  # trọng tâm: mảnh lớn nhất khi gỡ x có ≤ tot/2 đỉnh
            big = tot - sz[x]
            px = par[x]
            for w in adj[x]:
                if not removed[w] and w != px and sz[w] > big:
                    big = sz[w]
            if big * 2 <= tot:
                c = x  # @tam
                break
        # đếm các đường đi qua c
        cnt = [0] * (min(K, tot) + 1)
        L = len(cnt)
        cnt[0] = 1
        for w in adj[c]:
            if removed[w]:
                continue
            part = [w]
            par[w] = c
            dep[w] = 1
            for x in part:
                px = par[x]
                dx = dep[x] + 1
                for y in adj[x]:
                    if not removed[y] and y != px:
                        par[y] = x
                        dep[y] = dx
                        part.append(y)
            for x in part:
                if dep[x] <= K and K - dep[x] < L:
                    ans += cnt[K - dep[x]]  # @dem
            for x in part:
                if dep[x] < L:
                    cnt[dep[x]] += 1  # @them
        removed[c] = True  # @go
        for w in adj[c]:
            if not removed[w]:
                todo.append(w)
    print(ans)  # @in


main()
