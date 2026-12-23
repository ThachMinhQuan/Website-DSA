// G12. Đường thu phí: BFS 0-1. Cạnh 0 đẩy vào đầu deque, cạnh 1 đẩy vào cuối.
// Deque luôn chỉ chứa hai mức khoảng cách d và d + 1 (phần đầu là d), nên lấy ra theo thứ tự tăng như Dijkstra.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("THUPHI.INP", "r")) {
        freopen("THUPHI.INP", "r", stdin);
        freopen("THUPHI.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m, s;
    cin >> n >> m >> s;
    vector<vector<pair<int, int>>> adj(n + 1);   // (đỉnh kề, phí 0 hoặc 1)
    for (int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    const int INF = INT_MAX;
    vector<int> dist(n + 1, INF);
    deque<int> dq;
    dist[s] = 0;                                       // @goc
    dq.push_back(s);
    while (!dq.empty()) {
        int u = dq.front();                            // @lay
        dq.pop_front();
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;                 // @gian
                if (w == 0) dq.push_front(v);          // @dau
                else dq.push_back(v);                  // @cuoi
            }
        }
    }
    for (int v = 1; v <= n; v++) cout << (dist[v] == INF ? -1 : dist[v]) << (v < n ? ' ' : '\n');   // @in
    return 0;
}
