// H1. Thi đua: cộng điểm cho một người, hỏi tổng điểm cả nhóm do một người phụ trách (cây con).
// Trải cây thành mảng: DFS đánh số tin[v] lúc vào v, tout[v] = số lớn nhất đã dùng khi rời v.
// Cây con của v chiếm đúng đoạn liên tiếp [tin[v], tout[v]], nên hỏi cây con = hỏi tổng đoạn (Fenwick).
#include <bits/stdc++.h>
using namespace std;

int n, q;
vector<long long> bit;  // cây Fenwick trên mảng đã trải

void add(int i, long long x) {
    for (; i <= n; i += i & -i) bit[i] += x;
}

long long pre(int i) {
    long long s = 0;  // tổng có thể tới 10^5 · 10^9 · ... nên dùng long long
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("THIDUA.INP", "r")) {
        freopen("THIDUA.INP", "r", stdin);
        freopen("THIDUA.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> q;
    vector<long long> a(n + 1);
    for (int v = 1; v <= n; v++) cin >> a[v];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // DFS không đệ quy từ gốc 1; it[u] = vị trí láng giềng kế tiếp cần xét của u
    vector<int> tin(n + 1), tout(n + 1), par(n + 1, 0), it(n + 1, 0);
    vector<int> st = {1};
    int timer = 0;
    tin[1] = ++timer;                                  // @goc
    while (!st.empty()) {
        int u = st.back();
        if (it[u] < (int)adj[u].size()) {
            int v = adj[u][it[u]++];
            if (v == par[u]) continue;
            par[v] = u;
            tin[v] = ++timer;                          // @vao
            st.push_back(v);
        } else {
            tout[u] = timer;                           // @ra
            st.pop_back();
        }
    }
    bit.assign(n + 1, 0);
    for (int v = 1; v <= n; v++) add(tin[v], a[v]);    // @dat
    while (q--) {
        int t, v;
        cin >> t >> v;
        if (t == 1) {
            long long x;
            cin >> x;
            add(tin[v], x);                            // @cong
        } else {
            cout << pre(tout[v]) - pre(tin[v] - 1) << '\n';  // @hoi
        }
    }
    return 0;
}
