// E17. Đồ thị có hướng không chu trình (DAG), cạnh có trọng số. Tìm độ dài đường đi DÀI nhất từ 1 tới n
// và số đường đạt độ dài đó (mod 1e9 + 7). Không tới được thì in -1.
// Xét đỉnh theo thứ tự tô pô (Kahn): khi tới u, mọi đường vào u đã được tính xong.
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DAG.INP", "r")) {
        freopen("DAG.INP", "r", stdin);
        freopen("DAG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, long long>>> adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int k = 0; k < m; k++) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        indeg[v]++;
    }
    const long long NONE = LLONG_MIN;  // chưa có đường từ 1 tới đỉnh này
    vector<long long> dist(n + 1, NONE), cnt(n + 1, 0);
    dist[1] = 0;
    cnt[1] = 1;
    queue<int> q;
    for (int v = 1; v <= n; v++)
        if (indeg[v] == 0) q.push(v);
    while (!q.empty()) {
        int u = q.front();
        q.pop();                                                          // @topo
        for (auto [v, w] : adj[u]) {
            if (dist[u] != NONE) {
                if (dist[u] + w > dist[v]) {
                    // đường mới dài hơn: thay hẳn, số đường bằng số đường tới u
                    dist[v] = dist[u] + w;
                    cnt[v] = cnt[u];                                      // @tot-hon
                } else if (dist[u] + w == dist[v]) {
                    // dài bằng: cộng thêm các đường đi qua u
                    cnt[v] = (cnt[v] + cnt[u]) % MOD;                     // @bang
                }
            }
            // bỏ cạnh u -> v; v hết cạnh vào thì mọi đường tới v đã xét xong
            if (--indeg[v] == 0) q.push(v);                               // @xet-canh
        }
    }
    if (dist[n] == NONE) cout << -1 << '\n';
    else cout << dist[n] << ' ' << cnt[n] << '\n';                        // @in-kq
    return 0;
}
