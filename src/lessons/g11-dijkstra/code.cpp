// G11. Dijkstra dùng hàng đợi ưu tiên, đồ thị có hướng, trọng số không âm
#include <bits/stdc++.h>
using namespace std;

const long long INF = LLONG_MAX;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DUONGDI.INP", "r")) {
        freopen("DUONGDI.INP", "r", stdin);
        freopen("DUONGDI.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m, s;
    cin >> n >> m >> s;
    vector<vector<pair<int, int>>> adj(n + 1);          // adj[u] gồm các cặp (v, w)
    for (int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }

    // Đường đi dài tới 10^9 * 10^5 = 10^14, vượt int: dùng long long
    vector<long long> dist(n + 1, INF);
    vector<bool> done(n + 1, false);                    // done[u]: dist[u] đã chốt
    // greater<> biến hàng đợi thành heap nhỏ nhất: đỉnh heap là cặp (dist, đỉnh) nhỏ nhất
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    dist[s] = 0;                                        // @khoi-tao
    pq.push({0, s});                                    // @khoi-tao
    while (!pq.empty()) {                               // @vong-lap
        int u = pq.top().second;                        // @lay-dinh
        pq.pop();                                       // @lay-dinh
        if (done[u]) continue;                          // @bo-qua
        done[u] = true;                                 // @chot
        for (auto [v, w] : adj[u]) {                    // @duyet-canh
            if (dist[u] + w < dist[v]) {                // @gian
                dist[v] = dist[u] + w;                  // @cap-nhat
                pq.push({dist[v], v});                  // @cap-nhat
            }
        }
    }
    for (int v = 1; v <= n; v++) {                      // @in-kq
        cout << (dist[v] == INF ? -1 : dist[v]) << (v < n ? ' ' : '\n');
    }
    return 0;
}
