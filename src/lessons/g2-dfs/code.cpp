// G2. Nhật ký thám hiểm: DFS trên đồ thị có hướng, thời điểm vào/ra và phân loại cạnh.
// Dùng ngăn xếp tự quản lý thay cho đệ quy (đường đi dài 2·10^5 đỉnh có thể làm tràn ngăn xếp hệ thống).
// it[u] nhớ đã xét tới cạnh thứ mấy của u, để khi quay lại u thì đi tiếp cạnh kế.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("THAMHIEM.INP", "r")) {
        freopen("THAMHIEM.INP", "r", stdin);
        freopen("THAMHIEM.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
    }
    for (int u = 1; u <= n; u++) sort(adj[u].begin(), adj[u].end());
    vector<int> tin(n + 1, 0), tout(n + 1, 0), it(n + 1, 0), st;
    int timer = 0;
    long long tree = 0, back = 0, fwd = 0, cross = 0;
    for (int s = 1; s <= n; s++) {
        if (tin[s]) continue;
        tin[s] = ++timer;                              // @goc
        st.push_back(s);
        while (!st.empty()) {
            int u = st.back();
            if (it[u] == (int)adj[u].size()) {
                tout[u] = ++timer;                     // @ra
                st.pop_back();
                continue;
            }
            int v = adj[u][it[u]++];
            if (!tin[v]) {
                tree++;
                tin[v] = ++timer;                      // @cay
                st.push_back(v);
            } else if (!tout[v]) {
                back++;                                // @nguoc
            } else if (tin[v] > tin[u]) {
                fwd++;                                 // @xuoi
            } else {
                cross++;                               // @cheo
            }
        }
    }
    for (int u = 1; u <= n; u++) cout << tin[u] << ' ' << tout[u] << '\n';
    cout << tree << ' ' << back << ' ' << fwd << ' ' << cross << '\n';   // @in
    return 0;
}
