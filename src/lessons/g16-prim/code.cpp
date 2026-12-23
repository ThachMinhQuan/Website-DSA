// G16. Cáp quang từ trạm 1: cây khung nhỏ nhất bằng Prim (heap), in kèm cha của mỗi làng trong cây.
// Cây lớn dần từ làng 1. best[v] = cạnh rẻ nhất nối v với phần cây đã có; heap cho ra v có best nhỏ nhất.
// Một làng có thể nằm trong heap nhiều lần (bản cũ): lấy ra mà đã vào cây thì bỏ qua.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CAPQUANG.INP", "r")) {
        freopen("CAPQUANG.INP", "r", stdin);
        freopen("CAPQUANG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> adj(n + 1);   // (làng kề, chi phí)
    for (int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    const int INF = INT_MAX;
    vector<int> best(n + 1, INF), par(n + 1, 0);
    vector<char> inTree(n + 1, 0);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;   // (chi phí, làng)
    best[1] = 0;                                       // @goc
    pq.push({0, 1});
    long long total = 0;
    int cnt = 0;
    while (!pq.empty()) {
        auto [d, u] = pq.top();                        // @lay
        pq.pop();
        if (inTree[u]) continue;                       // @bo-qua
        inTree[u] = 1;                                 // @them
        total += d;
        cnt++;
        for (auto [v, w] : adj[u]) {
            if (!inTree[v] && w < best[v]) {
                best[v] = w;                           // @cap-nhat
                par[v] = u;
                pq.push({w, v});
            }
        }
    }
    if (cnt < n) {
        cout << -1 << '\n';                            // @in
        return 0;
    }
    cout << total << '\n';
    for (int v = 2; v <= n; v++) cout << par[v] << (v < n ? ' ' : '\n');
    return 0;
}
