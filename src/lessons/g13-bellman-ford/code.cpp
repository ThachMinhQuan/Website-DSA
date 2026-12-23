// G13. Mê cung đổi điểm: Bellman-Ford trên đồ thị có cạnh âm, phát hiện chu trình âm.
// Sau n - 1 vòng giãn mọi cạnh, khoảng cách đã đúng nếu không có chu trình âm đi tới được.
// Cạnh nào vẫn còn giãn được thì đầu cuối của nó bị chu trình âm ảnh hưởng: loang ra mọi đỉnh nó tới được.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOIDIEM.INP", "r")) {
        freopen("DOIDIEM.INP", "r", stdin);
        freopen("DOIDIEM.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m, s;
    cin >> n >> m >> s;
    vector<int> eu(m), ev(m);
    vector<long long> ew(m);                           // long long: tổng có thể tới 4·10^2 · 10^6 lần nhiều vòng
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        cin >> eu[i] >> ev[i] >> ew[i];
        adj[eu[i]].push_back(ev[i]);
    }
    const long long INF = LLONG_MAX;
    vector<long long> dist(n + 1, INF);
    dist[s] = 0;                                       // @goc
    for (int round = 1; round <= n - 1; round++) {
        bool changed = false;
        for (int i = 0; i < m; i++) {
            if (dist[eu[i]] == INF) continue;
            if (dist[eu[i]] + ew[i] < dist[ev[i]]) {
                dist[ev[i]] = dist[eu[i]] + ew[i];     // @gian
                changed = true;
            }
        }
        if (!changed) break;                           // @dung-som
    }
    // Vòng thứ n: cạnh nào còn giãn được thì có chu trình âm phía trước.
    vector<char> neg(n + 1, 0);
    queue<int> q;
    for (int i = 0; i < m; i++) {
        if (dist[eu[i]] != INF && dist[eu[i]] + ew[i] < dist[ev[i]] && !neg[ev[i]]) {
            neg[ev[i]] = 1;                            // @con-giam
            q.push(ev[i]);
        }
    }
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (!neg[v]) {
                neg[v] = 1;                            // @lan
                q.push(v);
            }
        }
    }
    for (int v = 1; v <= n; v++) {
        if (neg[v]) cout << "-INF";                    // @in
        else if (dist[v] == INF) cout << "INF";
        else cout << dist[v];
        cout << (v < n ? ' ' : '\n');
    }
    return 0;
}
