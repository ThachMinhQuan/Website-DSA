// G6. Chia đội: kiểm tra đồ thị hai phía bằng BFS tô hai màu; nếu không được thì chỉ ra một chu trình lẻ.
// BFS tô màu theo tính chẵn lẻ của khoảng cách. Cạnh u – v cùng màu nghĩa là dist[u] = dist[v]:
// leo hai đỉnh lên theo cha cho tới khi gặp nhau, được hai đường dài bằng nhau, cộng cạnh u – v là chu trình lẻ.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHIADOI.INP", "r")) {
        freopen("CHIADOI.INP", "r", stdin);
        freopen("CHIADOI.OUT", "w", stdout);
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
    vector<int> col(n + 1, 0), par(n + 1, 0);
    int bu = 0, bv = 0;  // cạnh xung đột (nếu có)
    for (int s = 1; s <= n && !bu; s++) {
        if (col[s]) continue;
        col[s] = 1;                                    // @goc
        queue<int> q;
        q.push(s);
        while (!q.empty() && !bu) {
            int u = q.front();                         // @lay
            q.pop();
            for (int v : adj[u]) {
                if (!col[v]) {
                    col[v] = 3 - col[u];               // @to
                    par[v] = u;
                    q.push(v);
                } else if (col[v] == col[u]) {
                    bu = u;                            // @xung-dot
                    bv = v;
                    break;
                }
            }
        }
    }
    if (!bu) {
        cout << "YES\n";
        for (int v = 1; v <= n; v++) cout << col[v] << (v < n ? ' ' : '\n');   // @in-mau
        return 0;
    }
    // u, v cùng tầng BFS: leo đồng thời tới tổ tiên chung
    vector<int> a, b;
    int x = bu, y = bv;
    while (x != y) {
        a.push_back(x);                                // @leo
        b.push_back(y);
        x = par[x];
        y = par[y];
    }
    a.push_back(x);
    a.insert(a.end(), b.rbegin(), b.rend());
    cout << "NO\n" << a.size() << '\n';                // @in-chu-trinh
    for (size_t i = 0; i < a.size(); i++) cout << a[i] << (i + 1 < a.size() ? ' ' : '\n');
    return 0;
}
