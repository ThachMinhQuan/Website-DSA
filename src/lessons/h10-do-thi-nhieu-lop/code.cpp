// H10. Vé xe: đi từ thành phố 1 tới n, mỗi con đường có giá vé; có K phiếu miễn phí, mỗi phiếu dùng cho một con đường.
// Đồ thị trạng thái nhiều lớp: trạng thái (k, v) = đang ở v, đã dùng k phiếu. Mỗi đường u–v giá w cho hai loại cạnh:
//   (k, u) → (k, v) giá w (trả tiền), và (k, u) → (k + 1, v) giá 0 (dùng phiếu, sang lớp sau).
// Dijkstra trên (K + 1) · n trạng thái; đáp án là min dist[k][n] với k = 0..K.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("VEXE.INP", "r")) {
        freopen("VEXE.INP", "r", stdin);
        freopen("VEXE.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m, K;
    cin >> n >> m >> K;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    const long long INF = LLONG_MAX;
    vector<vector<long long>> dist(K + 1, vector<long long>(n + 1, INF));
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> pq;
    dist[0][1] = 0;
    pq.push({0, 0, 1});
    while (!pq.empty()) {
        auto [d, k, u] = pq.top();                     // @lay
        pq.pop();
        if (d > dist[k][u]) continue;                  // @cu
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[k][v]) {
                dist[k][v] = d + w;                    // @tra
                pq.push({d + w, k, v});
            }
            if (k < K && d < dist[k + 1][v]) {
                dist[k + 1][v] = d;                    // @ve
                pq.push({d, k + 1, v});
            }
        }
    }
    long long best = INF;
    for (int k = 0; k <= K; k++) best = min(best, dist[k][n]);
    cout << (best == INF ? -1 : best) << '\n';         // @in
    return 0;
}
