// E16. Với mỗi đỉnh v của cây, tính tổng khoảng cách (số cạnh) từ v tới mọi đỉnh khác.
// Lượt lên: sz[v], sub[v] = tổng khoảng cách từ v tới các đỉnh trong cây con của v (gốc 1).
// Lượt xuống: dời gốc từ cha p sang con v, sz[v] đỉnh lại gần 1, n - sz[v] đỉnh xa thêm 1.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOIGOC.INP", "r")) {
        freopen("DOIGOC.INP", "r", stdin);
        freopen("DOIGOC.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<vector<int>> adj(n + 1);
    for (int k = 0; k < n - 1; k++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> order = {1}, par(n + 1, 0);
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (int v : adj[u])
            if (v != par[u]) {
                par[v] = u;
                order.push_back(v);
            }
    }
    // long long: tổng khoảng cách tới khoảng n^2 / 2 = 2*10^10
    vector<long long> sz(n + 1, 1), sub(n + 1, 0), ans(n + 1, 0);
    for (int i = n - 1; i >= 1; i--) {
        int v = order[i], p = par[v];
        sz[p] += sz[v];
        // mọi đỉnh trong cây con v cách p xa hơn cách v đúng 1
        sub[p] += sub[v] + sz[v];                                         // @len
    }
    ans[1] = sub[1];                                                      // @goc
    for (int i = 1; i < n; i++) {
        int v = order[i], p = par[v];
        // gốc dời từ p sang v: sz[v] đỉnh gần thêm 1, n - sz[v] đỉnh xa thêm 1
        ans[v] = ans[p] - sz[v] + (n - sz[v]);                            // @xuong
    }
    for (int v = 1; v <= n; v++) cout << ans[v] << (v == n ? '\n' : ' '); // @in-kq
    return 0;
}
