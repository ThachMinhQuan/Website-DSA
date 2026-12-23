// H3. Ống nước: khoảng cách giữa hai nút trong mạng ống dạng cây, mỗi câu hỏi O(1) nhờ LCA bằng bảng thưa.
// Dãy Euler: ghi đỉnh mỗi lần DFS đứng ở đó (lúc vào và mỗi lần quay về từ một con), dài 2n − 1.
// Giữa lần gặp đầu của u và của v, đỉnh nông nhất chính là LCA(u, v): bài toán thành min trên đoạn (RMQ).
// Khoảng cách = dist[u] + dist[v] − 2 · dist[LCA], với dist là tổng độ dài từ gốc.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("ONGNUOC.INP", "r")) {
        freopen("ONGNUOC.INP", "r", stdin);
        freopen("ONGNUOC.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    // DFS không đệ quy, ghi dãy Euler
    vector<int> dep(n + 1, 0), par(n + 1, 0), first(n + 1, 0), it(n + 1, 0), tour = {1};
    vector<long long> dist(n + 1, 0);  // tổng độ dài tới 10^5 · 10^9: cần long long
    vector<int> st = {1};
    while (!st.empty()) {
        int u = st.back();
        if (it[u] < (int)adj[u].size()) {
            auto [v, w] = adj[u][it[u]++];
            if (v == par[u]) continue;
            par[v] = u;
            dep[v] = dep[u] + 1;
            dist[v] = dist[u] + w;
            first[v] = tour.size();
            tour.push_back(v);                             // @vao
            st.push_back(v);
        } else {
            st.pop_back();
            if (!st.empty()) tour.push_back(st.back());    // @quay
        }
    }
    // bảng thưa: sp[k][i] = đỉnh nông nhất trong tour[i .. i + 2^k − 1]
    int m = tour.size();
    vector<int> lg(m + 1, 0);
    for (int i = 2; i <= m; i++) lg[i] = lg[i / 2] + 1;
    auto shallow = [&](int a, int b) { return dep[a] < dep[b] ? a : b; };
    vector<vector<int>> sp(lg[m] + 1);
    sp[0] = tour;
    for (int k = 1; k <= lg[m]; k++) {
        sp[k].resize(m - (1 << k) + 1);
        for (int i = 0; i + (1 << k) <= m; i++)
            sp[k][i] = shallow(sp[k - 1][i], sp[k - 1][i + (1 << (k - 1))]);  // @bang
    }
    while (q--) {
        int u, v;
        cin >> u >> v;
        int l = min(first[u], first[v]), r = max(first[u], first[v]);  // @hoi
        int k = lg[r - l + 1];
        int lca = shallow(sp[k][l], sp[k][r - (1 << k) + 1]);           // @lay
        cout << dist[u] + dist[v] - 2 * dist[lca] << '\n';              // @in
    }
    return 0;
}
