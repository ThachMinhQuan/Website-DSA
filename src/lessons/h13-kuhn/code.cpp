// H13. Ghép việc: cặp ghép lớn nhất trên đồ thị hai phía bằng thuật toán Kuhn (đường tăng luân phiên).
// Lần lượt từng bạn u: DFS tìm việc v chưa xét trong lượt này; v còn trống thì nhận luôn,
// v đã có người thì "đòi": thử cho người đang giữ v đi tìm việc khác. Tìm được thì đảo cả đường.
// Viết DFS bằng ngăn xếp: st chứa các bạn trên đường đang thử. O(n · m).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("GHEPVIEC.INP", "r")) {
        freopen("GHEPVIEC.INP", "r", stdin);
        freopen("GHEPVIEC.OUT", "w", stdout);
    }
    // @file-io-end
    int n, k, m;
    cin >> n >> k >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
    }
    vector<int> ml(n + 1, 0), mr(k + 1, 0), seen(k + 1, 0), it(n + 1, 0), st;
    int matched = 0;
    for (int root = 1; root <= n; root++) {
        it[root] = 0;                                  // @thu
        st.assign(1, root);
        bool found = false;
        while (!st.empty() && !found) {
            int u = st.back();
            if (it[u] == (int)adj[u].size()) {
                st.pop_back();                         // @that-bai
                continue;
            }
            int v = adj[u][it[u]++];
            if (seen[v] == root) continue;             // @xet
            seen[v] = root;
            if (mr[v] == 0) {                          // @tu-do
                int cur = v;                           // đảo đường: mỗi bạn trên st nhận việc mới
                for (int i = (int)st.size() - 1; i >= 0; i--) {
                    int w = st[i], prev = ml[w];
                    ml[w] = cur;                       // @dao
                    mr[cur] = w;
                    cur = prev;
                }
                found = true;
            } else {
                it[mr[v]] = 0;                         // @doi
                st.push_back(mr[v]);
            }
        }
        if (found) matched++;
    }
    cout << matched << '\n';                           // @in
    for (int u = 1; u <= n; u++) cout << ml[u] << (u < n ? ' ' : '\n');
    return 0;
}
