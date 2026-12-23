// G17. Đi phát báo: đường đi Euler (qua mỗi con phố đúng một lần) bằng Hierholzer, không đệ quy.
// Có đường Euler khi các cạnh liên thông và số đỉnh bậc lẻ là 0 hoặc 2 (khi có 2 thì xuất phát ở một đỉnh lẻ).
// Đi tham lam theo cạnh chưa dùng; tới đỉnh hết cạnh thì lùi lại và ghi đỉnh đó vào đường (theo thứ tự ngược).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("PHATBAO.INP", "r")) {
        freopen("PHATBAO.INP", "r", stdin);
        freopen("PHATBAO.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> adj(n + 1);   // (đỉnh kề, chỉ số cạnh)
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back({v, i});
        adj[v].push_back({u, i});
    }
    int odd = 0, start = 0;
    for (int u = n; u >= 1; u--) {
        if (adj[u].size() % 2 == 1) {
            odd++;                                     // @bac
            start = u;
        }
    }
    if (odd > 2) {
        cout << "NO\n";
        return 0;
    }
    if (!start)
        for (int u = n; u >= 1; u--)
            if (!adj[u].empty()) start = u;            // không có đỉnh lẻ: bắt đầu ở đỉnh nhỏ nhất có cạnh
    vector<char> used(m, 0);
    vector<int> ptr(n + 1, 0), st = {start}, path;     // @goc
    while (!st.empty()) {
        int u = st.back();
        while (ptr[u] < (int)adj[u].size() && used[adj[u][ptr[u]].second]) ptr[u]++;
        if (ptr[u] == (int)adj[u].size()) {
            path.push_back(u);                         // @lui
            st.pop_back();
        } else {
            auto [v, id] = adj[u][ptr[u]];
            used[id] = 1;                              // @di
            st.push_back(v);
        }
    }
    // Thiếu cạnh: có cạnh nằm ở thành phần khác, không đi tới được.
    if ((int)path.size() != m + 1) {
        cout << "NO\n";                                // @thieu
        return 0;
    }
    reverse(path.begin(), path.end());
    cout << "YES\n";                                   // @in
    for (int i = 0; i <= m; i++) cout << path[i] << (i < m ? ' ' : '\n');
    return 0;
}
