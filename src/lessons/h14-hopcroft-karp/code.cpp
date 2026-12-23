// H14. Dọn rác: mỗi ô có rác là một cạnh (hàng r, cột c); một lượt quét dọn sạch cả một hàng hoặc một cột.
// Số lượt ít nhất = phủ đỉnh nhỏ nhất = cặp ghép lớn nhất (định lý König).
// Ghép bằng Hopcroft-Karp: mỗi pha BFS chia lớp từ mọi hàng còn trống, rồi DFS (bằng ngăn xếp) chỉ đi theo
// lớp tăng dần để tìm nhiều đường tăng ngắn nhất cùng lúc. O(m √(R + C)).
// Dựng phủ: Z = đỉnh đi tới được từ hàng trống theo đường luân phiên; phủ = (hàng ngoài Z) ∪ (cột trong Z).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DONRAC.INP", "r")) {
        freopen("DONRAC.INP", "r", stdin);
        freopen("DONRAC.OUT", "w", stdout);
    }
    // @file-io-end
    int R, C, m;
    cin >> R >> C >> m;
    vector<vector<int>> adj(R + 1);
    for (int i = 0; i < m; i++) {
        int r, c;
        cin >> r >> c;
        adj[r].push_back(c);
    }
    const int INF = INT_MAX;
    vector<int> ml(R + 1, 0), mr(C + 1, 0), dist(R + 1), it(R + 1), st;
    int matched = 0;
    while (true) {
        queue<int> q;
        for (int u = 1; u <= R; u++) {
            if (!ml[u]) {
                dist[u] = 0;                           // @lop
                q.push(u);
            } else dist[u] = INF;
        }
        bool found = false;
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                int w = mr[v];
                if (!w) found = true;
                else if (dist[w] == INF) {
                    dist[w] = dist[u] + 1;             // @bfs
                    q.push(w);
                }
            }
        }
        if (!found) break;
        fill(it.begin(), it.end(), 0);
        for (int root = 1; root <= R; root++) {
            if (ml[root]) continue;
            st.assign(1, root);
            while (!st.empty()) {
                int u = st.back();
                if (it[u] == (int)adj[u].size()) {
                    dist[u] = INF;                     // @that-bai
                    st.pop_back();
                    continue;
                }
                int v = adj[u][it[u]++];
                int w = mr[v];
                if (!w) {
                    int cur = v;                       // @tang
                    for (int i = (int)st.size() - 1; i >= 0; i--) {
                        int x = st[i], prev = ml[x];
                        ml[x] = cur;
                        mr[cur] = x;
                        cur = prev;
                    }
                    matched++;
                    break;
                }
                if (dist[w] == dist[u] + 1) st.push_back(w);   // @doi
            }
        }
    }
    // König: đi luân phiên từ các hàng trống (hàng → cột theo cạnh bất kỳ, cột → hàng theo cạnh ghép).
    vector<char> zl(R + 1, 0), zr(C + 1, 0);
    queue<int> q;
    for (int u = 1; u <= R; u++)
        if (!ml[u]) zl[u] = 1, q.push(u);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (zr[v]) continue;
            zr[v] = 1;                                 // @konig
            int w = mr[v];
            if (w && !zl[w]) zl[w] = 1, q.push(w);
        }
    }
    vector<int> rows, cols;
    for (int u = 1; u <= R; u++)
        if (!zl[u]) rows.push_back(u);                 // @phu
    for (int v = 1; v <= C; v++)
        if (zr[v]) cols.push_back(v);
    cout << matched << '\n';                           // @in
    cout << rows.size();
    for (int u : rows) cout << ' ' << u;
    cout << '\n' << cols.size();
    for (int v : cols) cout << ' ' << v;
    cout << '\n';
    return 0;
}
