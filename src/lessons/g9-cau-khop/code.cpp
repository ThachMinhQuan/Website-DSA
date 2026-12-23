// G9. Mạng cáp: tìm đỉnh khớp và cầu bằng num/low trên cây DFS (Tarjan), không đệ quy.
// num[u] = thứ tự thăm; low[u] = num nhỏ nhất đi tới được từ cây con của u bằng tối đa một cạnh ngược.
// Cạnh cây p - u là cầu khi low[u] > num[p]; p (không phải gốc) là khớp khi có con u với low[u] >= num[p].
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("MANGCAP.INP", "r")) {
        freopen("MANGCAP.INP", "r", stdin);
        freopen("MANGCAP.OUT", "w", stdout);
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
    vector<int> num(n + 1, 0), low(n + 1, 0), it(n + 1, 0), pe(n + 1, -1), child(n + 1, 0), st;
    vector<char> cut(n + 1, 0);
    vector<pair<int, int>> bridges;
    int timer = 0;
    for (int s = 1; s <= n; s++) {
        if (num[s]) continue;
        num[s] = low[s] = ++timer;                     // @goc
        st.push_back(s);
        while (!st.empty()) {
            int u = st.back();
            if (it[u] < (int)adj[u].size()) {
                auto [v, id] = adj[u][it[u]++];
                if (id == pe[u]) continue;             // không đi ngược lại đúng cạnh vừa xuống
                if (num[v]) {
                    low[u] = min(low[u], num[v]);      // @nguoc
                } else {
                    pe[v] = id;
                    num[v] = low[v] = ++timer;         // @cay
                    st.push_back(v);
                }
                continue;
            }
            st.pop_back();
            if (st.empty()) break;                     // u là gốc: không có cha để cập nhật
            int p = st.back();
            low[p] = min(low[p], low[u]);              // @cap-nhat
            child[p]++;
            if (low[u] > num[p]) bridges.push_back({min(p, u), max(p, u)});   // @cau
            if (p != s && low[u] >= num[p]) cut[p] = 1;                       // @khop
        }
        if (child[s] >= 2) cut[s] = 1;                 // @goc-khop
    }
    vector<int> cuts;
    for (int u = 1; u <= n; u++)
        if (cut[u]) cuts.push_back(u);
    sort(bridges.begin(), bridges.end());
    cout << cuts.size();                               // @in
    for (int u : cuts) cout << ' ' << u;
    cout << '\n' << bridges.size() << '\n';
    for (auto [a, b] : bridges) cout << a << ' ' << b << '\n';
    return 0;
}
