// H11. Cụm bền: tách mạng thành các khối song liên thông đỉnh (gỡ một máy bất kỳ trong khối, phần còn lại vẫn thông).
// Tarjan không đệ quy với num/low như G9, thêm ngăn xếp đỉnh vs. Khi xong con u của p mà low[u] >= num[p]:
// p tách cây con của u ra, nên lấy các đỉnh trên vs tới u, cộng thêm p, được một khối. Máy lẻ loi là một khối 1 đỉnh.
// Đỉnh khớp thuộc nhiều khối; các khối nối với nhau qua đỉnh khớp thành cây khối–khớp.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CUMBEN.INP", "r")) {
        freopen("CUMBEN.INP", "r", stdin);
        freopen("CUMBEN.OUT", "w", stdout);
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
    vector<int> num(n + 1, 0), low(n + 1, 0), it(n + 1, 0), pe(n + 1, -1), st, vs;
    vector<int> cnt(n + 1, 0);  // số khối chứa mỗi đỉnh
    int timer = 0, blocks = 0, biggest = 0;
    for (int s = 1; s <= n; s++) {
        if (num[s]) continue;
        num[s] = low[s] = ++timer;                     // @goc
        if (adj[s].empty()) {                          // máy lẻ loi: khối một đỉnh
            cnt[s]++;                                  // @le
            blocks++;
            biggest = max(biggest, 1);
            continue;
        }
        st.push_back(s);
        vs.push_back(s);
        while (!st.empty()) {
            int u = st.back();
            if (it[u] < (int)adj[u].size()) {
                auto [v, id] = adj[u][it[u]++];
                if (id == pe[u]) continue;
                if (num[v]) {
                    low[u] = min(low[u], num[v]);      // @nguoc
                } else {
                    pe[v] = id;
                    num[v] = low[v] = ++timer;         // @cay
                    st.push_back(v);
                    vs.push_back(v);
                }
                continue;
            }
            st.pop_back();
            if (st.empty()) break;
            int p = st.back();
            low[p] = min(low[p], low[u]);              // @cap-nhat
            if (low[u] >= num[p]) {                    // @tach
                int sz = 1;                            // tính cả p
                while (true) {
                    int x = vs.back();
                    vs.pop_back();
                    cnt[x]++;                          // @khoi
                    sz++;
                    if (x == u) break;
                }
                cnt[p]++;
                blocks++;
                biggest = max(biggest, sz);
            }
        }
        vs.clear();  // còn lại đúng gốc s
    }
    cout << blocks << ' ' << biggest << '\n';          // @in
    for (int v = 1; v <= n; v++) cout << cnt[v] << (v < n ? ' ' : '\n');
    return 0;
}
