// H17. Chặn dịch: đóng một số tuyến xe một chiều (tuyến i tốn c_i) để không còn đường từ 1 tới n, tốn ít nhất.
// Lát cắt nhỏ nhất = luồng cực đại (định lý max-flow min-cut). Tính luồng bằng Dinic (như H16, cạnh có hướng).
// Hết đường tăng: S = các thành phố đi tới được từ 1 trên đồ thị dư. Tuyến nào đi từ S ra ngoài S đều đã đầy,
// tổng sức chứa của chúng đúng bằng luồng: đóng đúng các tuyến đó.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHANDICH.INP", "r")) {
        freopen("CHANDICH.INP", "r", stdin);
        freopen("CHANDICH.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    vector<int> to, U(m), V(m);
    vector<long long> cap;
    for (int i = 0; i < m; i++) {
        long long c;
        cin >> U[i] >> V[i] >> c;
        adj[U[i]].push_back(to.size());
        to.push_back(V[i]);
        cap.push_back(c);
        adj[V[i]].push_back(to.size());
        to.push_back(U[i]);
        cap.push_back(0);
    }
    const int s = 1, t = n;
    long long flow = 0;
    vector<int> level(n + 1), it(n + 1), path;
    while (true) {
        fill(level.begin(), level.end(), -1);
        level[s] = 0;                                  // @bfs
        queue<int> q;
        q.push(s);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int e : adj[u])
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[u] + 1;
                    q.push(to[e]);
                }
        }
        if (level[t] < 0) break;                       // @het
        fill(it.begin(), it.end(), 0);
        while (true) {
            path.clear();
            int u = s;
            while (u != t) {
                while (it[u] < (int)adj[u].size()) {
                    int e = adj[u][it[u]];
                    if (cap[e] > 0 && level[to[e]] == level[u] + 1) break;
                    it[u]++;
                }
                if (it[u] == (int)adj[u].size()) {
                    if (u == s) break;
                    level[u] = -1;
                    int e = path.back();
                    path.pop_back();
                    u = to[e ^ 1];
                    it[u]++;
                    continue;
                }
                int e = adj[u][it[u]];
                path.push_back(e);
                u = to[e];
            }
            if (u != t) break;
            long long f = LLONG_MAX;
            for (int e : path) f = min(f, cap[e]);
            for (int e : path) {
                cap[e] -= f;                           // @day
                cap[e ^ 1] += f;
            }
            flow += f;
        }
    }
    // Phía nguồn S của lát cắt: BFS trên đồ thị dư từ 1.
    vector<char> inS(n + 1, 0);
    queue<int> q;
    inS[s] = 1;
    q.push(s);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int e : adj[u])
            if (cap[e] > 0 && !inS[to[e]]) {
                inS[to[e]] = 1;                        // @phia
                q.push(to[e]);
            }
    }
    vector<int> cut;
    for (int i = 0; i < m; i++)
        if (inS[U[i]] && !inS[V[i]]) cut.push_back(i + 1);   // @cat
    cout << flow << '\n' << cut.size();                // @in
    for (int i : cut) cout << ' ' << i;
    cout << '\n';
    return 0;
}
