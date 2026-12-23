// G14. Bản đồ du lịch: Floyd-Warshall, khoảng cách ngắn nhất giữa mọi cặp đỉnh.
// Sau khi xét xong đỉnh trung gian k, d[i][j] là đường ngắn nhất chỉ đi qua các đỉnh trung gian 1..k.
// Cạnh có thể âm (đề bảo đảm không có chu trình âm).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DULICH.INP", "r")) {
        freopen("DULICH.INP", "r", stdin);
        freopen("DULICH.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    const long long INF = LLONG_MAX / 4;
    vector<vector<long long>> d(n + 1, vector<long long>(n + 1, INF));
    for (int i = 1; i <= n; i++) d[i][i] = 0;          // @khoi-tao
    for (int i = 0; i < m; i++) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        d[u][v] = min(d[u][v], w);                     // @canh
    }
    for (int k = 1; k <= n; k++) {                     // @trung-gian
        for (int i = 1; i <= n; i++) {
            if (d[i][k] == INF) continue;
            for (int j = 1; j <= n; j++) {
                if (d[k][j] != INF && d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];       // @gian
            }
        }
    }
    int q;
    cin >> q;
    while (q--) {
        int u, v;
        cin >> u >> v;
        cout << (d[u][v] == INF ? -1 : d[u][v]) << '\n';   // @tra-loi
    }
    return 0;
}
