// H6. Tuần tra: đặt lại mức nguy hiểm của một trạm, hỏi mức lớn nhất trên đường đi giữa hai trạm (cây).
// Phân rã nặng nhẹ: mỗi đỉnh chọn con nặng (cây con lớn nhất); các cạnh nặng nối thành chuỗi.
// Đánh số pos sao cho mỗi chuỗi là một đoạn liên tiếp. Đường u–v cắt thành O(log n) đoạn chuỗi,
// mỗi đoạn hỏi max trên cây phân đoạn: O(log² n) mỗi câu hỏi.
#include <bits/stdc++.h>
using namespace std;

int n, q;
vector<int> seg;  // cây phân đoạn max, lá ở seg[n + pos]

void update(int p, int x) {
    for (seg[p += n] = x; p > 1; p >>= 1) seg[p >> 1] = max(seg[p], seg[p ^ 1]);
}

int query(int l, int r) {  // max trên [l, r]
    int res = INT_MIN;
    for (l += n, r += n + 1; l < r; l >>= 1, r >>= 1) {
        if (l & 1) res = max(res, seg[l++]);
        if (r & 1) res = max(res, seg[--r]);
    }
    return res;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TUANTRA.INP", "r")) {
        freopen("TUANTRA.INP", "r", stdin);
        freopen("TUANTRA.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> q;
    vector<int> a(n + 1);
    for (int v = 1; v <= n; v++) cin >> a[v];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> order = {1}, par(n + 1, 0), dep(n + 1, 0);
    for (int i = 0; i < (int)order.size(); i++)
        for (int v : adj[order[i]])
            if (v != par[order[i]]) {
                par[v] = order[i];
                dep[v] = dep[order[i]] + 1;
                order.push_back(v);
            }
    vector<int> sz(n + 1, 1), heavy(n + 1, 0);
    for (int i = n - 1; i >= 1; i--) {
        int v = order[i], p = par[v];
        sz[p] += sz[v];
    }
    for (int i = n - 1; i >= 1; i--) {  // chọn con nặng: cây con lớn nhất, gặp trước được ưu tiên
        int v = order[i], p = par[v];
        if (heavy[p] == 0 || sz[v] >= sz[heavy[p]]) heavy[p] = v;  // @nang
    }
    vector<int> head(n + 1), pos(n + 1);
    int cur = 0;
    for (int v : order)
        if (v == 1 || heavy[par[v]] != v)  // v mở đầu một chuỗi
            for (int u = v; u; u = heavy[u]) {
                head[u] = v;
                pos[u] = cur++;                        // @chuoi
            }
    seg.assign(2 * n, INT_MIN);
    for (int v = 1; v <= n; v++) seg[n + pos[v]] = a[v];
    for (int i = n - 1; i >= 1; i--) seg[i] = max(seg[2 * i], seg[2 * i + 1]);
    while (q--) {
        int t, u, v;
        cin >> t >> u >> v;
        if (t == 1) {
            update(pos[u], v);                         // @sua
            continue;
        }
        int res = INT_MIN;
        while (head[u] != head[v]) {
            if (dep[head[u]] < dep[head[v]]) swap(u, v);
            res = max(res, query(pos[head[u]], pos[u]));  // @doan
            u = par[head[u]];
        }
        if (dep[u] > dep[v]) swap(u, v);
        res = max(res, query(pos[u], pos[v]));         // @cuoi
        cout << res << '\n';                           // @in
    }
    return 0;
}
