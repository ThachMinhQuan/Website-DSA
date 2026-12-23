// G3. Tin đồn lan: BFS từ s, khoảng cách ngắn nhất và số đường đi ngắn nhất tới mọi đỉnh.
// BFS lấy đỉnh theo thứ tự khoảng cách không giảm (hàng đợi chứa lớp d rồi mới tới lớp d + 1),
// nên khi lấy u ra, cnt[u] đã đủ: mọi đường ngắn nhất tới u đều đi qua một đỉnh lớp trước.
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TINDON.INP", "r")) {
        freopen("TINDON.INP", "r", stdin);
        freopen("TINDON.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m, s;
    cin >> n >> m >> s;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> dist(n + 1, -1);
    vector<long long> cnt(n + 1, 0);
    queue<int> q;
    dist[s] = 0;                                       // @khoi-tao
    cnt[s] = 1;
    q.push(s);
    while (!q.empty()) {
        int u = q.front();                             // @lay
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;                 // @moi
                cnt[v] = cnt[u];
                q.push(v);
            } else if (dist[v] == dist[u] + 1) {
                cnt[v] = (cnt[v] + cnt[u]) % MOD;      // @them-cach
            }
        }
    }
    for (int v = 1; v <= n; v++) cout << dist[v] << ' ' << cnt[v] << '\n';   // @in
    return 0;
}
