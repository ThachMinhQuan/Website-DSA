// G5. Quần đảo: tô màu từng thành phần liên thông của đồ thị vô hướng.
// Duyệt đỉnh 1..n; gặp đỉnh chưa tô thì mở màu mới và loang (DFS bằng ngăn xếp) tô cả thành phần.
// Thành phần được đánh số theo thứ tự đỉnh nhỏ nhất của nó.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("QUANDAO2.INP", "r")) {
        freopen("QUANDAO2.INP", "r", stdin);
        freopen("QUANDAO2.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> color(n + 1, 0), sizes, st;
    int k = 0;
    for (int s = 1; s <= n; s++) {
        if (color[s]) continue;
        color[s] = ++k;                                // @mau-moi
        st.push_back(s);
        int sz = 0;
        while (!st.empty()) {
            int u = st.back();                         // @lay
            st.pop_back();
            sz++;
            for (int v : adj[u]) {
                if (!color[v]) {
                    color[v] = k;                      // @to
                    st.push_back(v);
                }
            }
        }
        sizes.push_back(sz);                           // @xong
    }
    cout << k << '\n';
    for (int i = 0; i < k; i++) cout << sizes[i] << (i + 1 < k ? ' ' : '\n');
    for (int v = 1; v <= n; v++) cout << color[v] << (v < n ? ' ' : '\n');   // @in
    return 0;
}
