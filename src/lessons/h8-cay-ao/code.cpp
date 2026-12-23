// H8. Họp nhóm: mỗi câu hỏi cho k thành phố; tính tổng khoảng cách của mọi cặp trong k thành phố đó (cây n đỉnh).
// Cây ảo: chỉ giữ các đỉnh khoá và LCA của các cặp kề nhau theo tin, tối đa 2k − 1 đỉnh.
// Sắp các đỉnh theo tin: cha trên cây ảo của nodes[i] là LCA(nodes[i−1], nodes[i]); cạnh ảo dài dep[v] − dep[cha].
// Một cạnh ảo có c đỉnh khoá phía dưới được c · (k − c) cặp đi qua: cộng độ dài × c × (k − c).
#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> tin, dep, lg;
vector<vector<int>> sp;  // bảng thưa trên dãy Euler: đỉnh nông nhất

int shallow(int a, int b) { return dep[a] < dep[b] ? a : b; }

int lca(int u, int v) {
    int l = tin[u], r = tin[v];
    if (l > r) swap(l, r);
    int k = lg[r - l + 1];
    return shallow(sp[k][l], sp[k][r - (1 << k) + 1]);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HOPNHOM.INP", "r")) {
        freopen("HOPNHOM.INP", "r", stdin);
        freopen("HOPNHOM.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> n >> q;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // DFS không đệ quy: dãy Euler, tin = vị trí gặp đầu tiên
    tin.assign(n + 1, 0);
    dep.assign(n + 1, 0);
    vector<int> par(n + 1, 0), it(n + 1, 0), tour = {1}, st = {1};
    while (!st.empty()) {
        int u = st.back();
        if (it[u] < (int)adj[u].size()) {
            int v = adj[u][it[u]++];
            if (v == par[u]) continue;
            par[v] = u;
            dep[v] = dep[u] + 1;
            tin[v] = tour.size();
            tour.push_back(v);
            st.push_back(v);
        } else {
            st.pop_back();
            if (!st.empty()) tour.push_back(st.back());
        }
    }
    int m = tour.size();
    lg.assign(m + 1, 0);
    for (int i = 2; i <= m; i++) lg[i] = lg[i / 2] + 1;
    sp.assign(lg[m] + 1, {});
    sp[0] = tour;
    for (int k = 1; k <= lg[m]; k++)
        for (int i = 0; i + (1 << k) <= m; i++) sp[k].push_back(shallow(sp[k - 1][i], sp[k - 1][i + (1 << (k - 1))]));
    auto byTin = [&](int a, int b) { return tin[a] < tin[b]; };
    vector<int> isKey(n + 1, 0), cnt(n + 1, 0), vpar(n + 1, 0);
    while (q--) {
        int k;
        cin >> k;
        vector<int> keys(k);
        for (int& x : keys) cin >> x;
        sort(keys.begin(), keys.end(), byTin);                    // @sx
        vector<int> nodes = keys;
        for (int i = 0; i + 1 < k; i++) nodes.push_back(lca(keys[i], keys[i + 1]));  // @lca
        sort(nodes.begin(), nodes.end(), byTin);
        nodes.erase(unique(nodes.begin(), nodes.end()), nodes.end());
        for (int i = 1; i < (int)nodes.size(); i++) vpar[nodes[i]] = lca(nodes[i - 1], nodes[i]);  // @cha
        for (int x : keys) isKey[x] = 1;
        long long ans = 0;  // tới 5·10^9 cặp × 5·10^4: cần long long
        for (int i = (int)nodes.size() - 1; i >= 0; i--) {  // tin giảm dần: con trước cha
            int v = nodes[i];
            cnt[v] += isKey[v];
            if (i > 0) {
                ans += 1LL * (dep[v] - dep[vpar[v]]) * cnt[v] * (k - cnt[v]);  // @dem
                cnt[vpar[v]] += cnt[v];
            }
        }
        for (int v : nodes) isKey[v] = cnt[v] = 0;  // dọn cho câu sau: chỉ O(k)
        cout << ans << '\n';                                      // @in
    }
    return 0;
}
