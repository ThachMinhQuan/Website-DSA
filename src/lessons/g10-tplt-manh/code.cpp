// G10. Loan tin: thành phần liên thông mạnh bằng Tarjan (không đệ quy), rồi đếm thành phần nguồn của đồ thị co.
// num/low như cây DFS; đỉnh vào thêm ngăn xếp stk và ở đó tới khi cả thành phần của nó được tách ra.
// u là "gốc" của một thành phần khi low[u] == num[u]: lấy khỏi stk mọi đỉnh tới u.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LOANTIN.INP", "r")) {
        freopen("LOANTIN.INP", "r", stdin);
        freopen("LOANTIN.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) {
        cin >> u >> v;
        adj[u].push_back(v);
    }
    vector<int> num(n + 1, 0), low(n + 1, 0), it(n + 1, 0), comp(n + 1, 0), st, stk;
    vector<char> onStk(n + 1, 0);
    int timer = 0, cnt = 0;
    for (int s = 1; s <= n; s++) {
        if (num[s]) continue;
        num[s] = low[s] = ++timer;                     // @goc
        st.push_back(s);
        stk.push_back(s);
        onStk[s] = 1;
        while (!st.empty()) {
            int u = st.back();
            if (it[u] < (int)adj[u].size()) {
                int v = adj[u][it[u]++];               // @xet
                if (!num[v]) {
                    num[v] = low[v] = ++timer;         // @cay
                    st.push_back(v);
                    stk.push_back(v);
                    onStk[v] = 1;
                } else if (onStk[v]) {
                    low[u] = min(low[u], num[v]);      // @nguoc
                }
                continue;
            }
            st.pop_back();
            if (!st.empty()) low[st.back()] = min(low[st.back()], low[u]);   // @cap-nhat
            if (low[u] == num[u]) {
                cnt++;                                 // @goc-tp
                while (true) {
                    int x = stk.back();
                    stk.pop_back();
                    onStk[x] = 0;
                    comp[x] = cnt;                     // @tach
                    if (x == u) break;
                }
            }
        }
    }
    // Đánh số lại: thành phần chứa đỉnh nhỏ hơn được số nhỏ hơn.
    vector<int> label(cnt + 1, 0), hasIn(cnt + 1, 0);
    int k = 0;
    for (int v = 1; v <= n; v++)
        if (!label[comp[v]]) label[comp[v]] = ++k;
    for (auto [u, v] : edges)
        if (comp[u] != comp[v]) hasIn[label[comp[v]]] = 1;                 // @co
    int sources = 0;
    for (int c = 1; c <= k; c++) sources += !hasIn[c];
    cout << k << '\n';                                 // @in
    for (int v = 1; v <= n; v++) cout << label[comp[v]] << (v < n ? ' ' : '\n');
    cout << sources << '\n';
    return 0;
}
