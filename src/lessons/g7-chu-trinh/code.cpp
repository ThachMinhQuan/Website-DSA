// G7. Bế tắc: tìm một chu trình trong đồ thị có hướng bằng DFS ba màu.
// màu 0 = chưa thăm, 1 = đang trên đường đi (trong ngăn xếp), 2 = đã xong.
// Cạnh u -> v mà v đang màu 1 là cạnh ngược: đường v ~> u cộng cạnh đó khép thành vòng.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BETAC.INP", "r")) {
        freopen("BETAC.INP", "r", stdin);
        freopen("BETAC.OUT", "w", stdout);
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
    vector<int> color(n + 1, 0), par(n + 1, 0), it(n + 1, 0), st;
    int cu = 0, cv = 0;
    for (int s = 1; s <= n && !cu; s++) {
        if (color[s]) continue;
        color[s] = 1;                                  // @goc
        st.push_back(s);
        while (!st.empty() && !cu) {
            int u = st.back();
            if (it[u] == (int)adj[u].size()) {
                color[u] = 2;                          // @xong
                st.pop_back();
                continue;
            }
            int v = adj[u][it[u]++];                   // @xet
            if (color[v] == 0) {
                par[v] = u;
                color[v] = 1;                          // @vao
                st.push_back(v);
            } else if (color[v] == 1) {
                cu = u;                                // @nguoc
                cv = v;
            }
        }
    }
    if (!cu) {
        cout << "NO\n";                                // @khong-vong
        return 0;
    }
    // Đi ngược theo cha từ u về v, rồi đảo lại để được v -> ... -> u.
    vector<int> cyc;
    for (int x = cu; x != cv; x = par[x]) cyc.push_back(x);   // @truy-vet
    cyc.push_back(cv);
    reverse(cyc.begin(), cyc.end());
    cout << "YES\n" << cyc.size() << '\n';             // @in-vong
    for (size_t i = 0; i < cyc.size(); i++) cout << cyc[i] << (i + 1 < cyc.size() ? ' ' : '\n');
    return 0;
}
