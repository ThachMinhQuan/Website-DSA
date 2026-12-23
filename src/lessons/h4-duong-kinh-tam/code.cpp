// H4. Xây trạm: đường kính, tâm và trọng tâm của cây.
// Đường kính: BFS từ đỉnh bất kỳ tới đỉnh xa nhất a; BFS từ a tới đỉnh xa nhất b; đường a–b dài nhất.
// Tâm (giảm khoảng cách xa nhất): một hoặc hai đỉnh giữa đường kính.
// Trọng tâm (gỡ ra thì mảnh lớn nhất nhỏ nhất, luôn ≤ n/2): tính cỡ cây con, xét mảnh trên cha là n − sz[v].
#include <bits/stdc++.h>
using namespace std;

int n;
vector<vector<int>> adj;

// BFS từ s: trả về thứ tự thăm, điền dist và par
vector<int> bfs(int s, vector<int>& dist, vector<int>& par) {
    dist.assign(n + 1, -1);
    par.assign(n + 1, 0);
    vector<int> order = {s};
    dist[s] = 0;
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (int v : adj[u])
            if (dist[v] < 0) {
                dist[v] = dist[u] + 1;
                par[v] = u;
                order.push_back(v);
            }
    }
    return order;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("XAYTRAM.INP", "r")) {
        freopen("XAYTRAM.INP", "r", stdin);
        freopen("XAYTRAM.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    adj.assign(n + 1, {});
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> dist, par;
    vector<int> order = bfs(1, dist, par);
    int a = order.back();                              // @xa1
    order = bfs(a, dist, par);
    int b = order.back();                              // @xa2
    int D = dist[b];
    vector<int> path;                                  // đường từ b về a
    for (int v = b; v != a; v = par[v]) path.push_back(v);
    path.push_back(a);                                 // @duong
    vector<int> centers = {path[D / 2]};
    if (D % 2 == 1) centers.push_back(path[D / 2 + 1]);
    sort(centers.begin(), centers.end());              // @tam
    // cỡ cây con khi gốc là 1: duyệt thứ tự BFS ngược (con trước cha)
    order = bfs(1, dist, par);
    vector<int> sz(n + 1, 1), big(n + 1, 0);          // big[v] = cây con lớn nhất của v
    for (int i = n - 1; i >= 1; i--) {
        int v = order[i];
        sz[par[v]] += sz[v];                           // @sz
        big[par[v]] = max(big[par[v]], sz[v]);
    }
    vector<int> cents;
    for (int v = 1; v <= n; v++)
        if (max(big[v], n - sz[v]) * 2 <= n) cents.push_back(v);  // @trong
    cout << D << '\n';                                 // @in
    for (int i = 0; i < (int)centers.size(); i++) cout << centers[i] << (i + 1 < (int)centers.size() ? ' ' : '\n');
    for (int i = 0; i < (int)cents.size(); i++) cout << cents[i] << (i + 1 < (int)cents.size() ? ' ' : '\n');
    return 0;
}
