// H7. Cặp đèn: đếm số cặp đỉnh (u < v) có khoảng cách đúng K trên cây, bằng phân rã trọng tâm.
// Lấy trọng tâm c của thành phần hiện tại: mọi đường đi hoặc qua c, hoặc nằm trọn trong một mảnh sau khi gỡ c.
// Đường qua c: duyệt lần lượt từng mảnh, với đỉnh ở độ sâu d ghép với cnt[K − d] (số đỉnh đã gặp ở độ sâu K − d
// trong các mảnh trước, cnt[0] = 1 là chính c), rồi mới thêm độ sâu của mảnh vào cnt. Sau đó gỡ c, làm tiếp từng mảnh.
// Mỗi mảnh có cỡ ≤ một nửa, nên mỗi đỉnh nằm trong O(log n) tầng: tổng O(n log n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CAPDEN.INP", "r")) {
        freopen("CAPDEN.INP", "r", stdin);
        freopen("CAPDEN.OUT", "w", stdout);
    }
    // @file-io-end
    int n, K;
    cin >> n >> K;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<char> removed(n + 1, 0);
    vector<int> par(n + 1), sz(n + 1), dep(n + 1);
    long long ans = 0;                     // số cặp tới n(n−1)/2 ≈ 5·10^9: cần long long
    vector<int> todo = {1};                // mỗi phần tử: một đỉnh của một thành phần chưa xử lý
    while (!todo.empty()) {
        int r = todo.back();
        todo.pop_back();
        // BFS lấy thành phần chứa r, tính cỡ cây con (gốc r)
        vector<int> comp = {r};
        par[r] = 0;
        for (int i = 0; i < (int)comp.size(); i++)
            for (int w : adj[comp[i]])
                if (!removed[w] && w != par[comp[i]]) {
                    par[w] = comp[i];
                    comp.push_back(w);
                }
        int tot = comp.size();
        for (int x : comp) sz[x] = 1;
        for (int i = tot - 1; i >= 1; i--) sz[par[comp[i]]] += sz[comp[i]];
        int c = r;
        for (int x : comp) {  // trọng tâm: mảnh lớn nhất khi gỡ x có ≤ tot/2 đỉnh
            int big = tot - sz[x];
            for (int w : adj[x])
                if (!removed[w] && w != par[x]) big = max(big, sz[w]);
            if (big * 2 <= tot) {
                c = x;                                 // @tam
                break;
            }
        }
        // đếm các đường đi qua c
        vector<long long> cnt(min(K, tot) + 1, 0);
        cnt[0] = 1;
        for (int w : adj[c]) {
            if (removed[w]) continue;
            vector<int> part = {w};
            par[w] = c;
            dep[w] = 1;
            for (int i = 0; i < (int)part.size(); i++)
                for (int y : adj[part[i]])
                    if (!removed[y] && y != par[part[i]]) {
                        par[y] = part[i];
                        dep[y] = dep[part[i]] + 1;
                        part.push_back(y);
                    }
            for (int x : part)
                if (dep[x] <= K && K - dep[x] < (int)cnt.size()) ans += cnt[K - dep[x]];  // @dem
            for (int x : part)
                if (dep[x] < (int)cnt.size()) cnt[dep[x]]++;  // @them
        }
        removed[c] = 1;                                // @go
        for (int w : adj[c])
            if (!removed[w]) todo.push_back(w);
    }
    cout << ans << '\n';                               // @in
    return 0;
}
