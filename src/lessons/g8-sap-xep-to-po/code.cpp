// G8. Lịch học: sắp xếp tô pô theo Kahn, luôn chọn môn có số nhỏ nhất đang đủ điều kiện.
// indeg[v] = số môn tiên quyết của v chưa học. Môn có indeg = 0 thì học được ngay.
// Dùng hàng đợi ưu tiên (min-heap) để thứ tự in ra là nhỏ nhất theo thứ tự từ điển.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LICHHOC.INP", "r")) {
        freopen("LICHHOC.INP", "r", stdin);
        freopen("LICHHOC.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        indeg[v]++;
    }
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int u = 1; u <= n; u++)
        if (indeg[u] == 0) pq.push(u);                 // @nguon
    vector<int> order;
    while (!pq.empty()) {
        int u = pq.top();                              // @lay
        pq.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            indeg[v]--;                                // @giam
            if (indeg[v] == 0) pq.push(v);             // @them
        }
    }
    // Còn môn chưa học được: các môn đó chờ nhau thành vòng.
    if ((int)order.size() < n) {
        cout << -1 << '\n';                            // @co-vong
        return 0;
    }
    for (int i = 0; i < n; i++) cout << order[i] << (i + 1 < n ? ' ' : '\n');   // @in
    return 0;
}
