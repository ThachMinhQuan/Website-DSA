// H15. Tiếp nước: luồng cực đại từ trạm 1 tới trạm n bằng Edmonds-Karp (Ford-Fulkerson + BFS).
// Mỗi ống u → v sức chứa c thành cạnh xuôi (còn c) và cạnh ngược (còn 0), cặp cạnh e và e ^ 1.
// Lặp: BFS trên đồ thị dư tìm đường ngắn nhất (ít ống nhất) từ 1 tới n; đẩy theo đó lượng bằng cạnh hẹp nhất.
// Đẩy qua e thì cạnh dư e giảm, cạnh ngược e ^ 1 tăng (cho phép "rút lại" nước đã đẩy). O(n · m²).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TIEPNUOC.INP", "r")) {
        freopen("TIEPNUOC.INP", "r", stdin);
        freopen("TIEPNUOC.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    vector<int> to;
    vector<long long> cap;   // sức chứa còn lại; tổng có thể vượt int
    for (int i = 0; i < m; i++) {
        int u, v;
        long long c;
        cin >> u >> v >> c;
        adj[u].push_back(to.size());
        to.push_back(v);
        cap.push_back(c);
        adj[v].push_back(to.size());
        to.push_back(u);
        cap.push_back(0);
    }
    long long flow = 0;
    vector<int> pe(n + 1);
    while (true) {
        fill(pe.begin(), pe.end(), -1);
        pe[1] = -2;                                    // @bfs
        queue<int> q;
        q.push(1);
        while (!q.empty() && pe[n] == -1) {
            int u = q.front();
            q.pop();
            for (int e : adj[u]) {
                int v = to[e];
                if (cap[e] > 0 && pe[v] == -1) {
                    pe[v] = e;                         // @tham
                    q.push(v);
                }
            }
        }
        if (pe[n] == -1) break;                        // @khong-duong
        long long f = LLONG_MAX;
        for (int v = n; v != 1; v = to[pe[v] ^ 1])
            f = min(f, cap[pe[v]]);                    // @nut-chai
        for (int v = n; v != 1; v = to[pe[v] ^ 1]) {
            cap[pe[v]] -= f;                           // @day
            cap[pe[v] ^ 1] += f;
        }
        flow += f;
    }
    cout << flow << '\n';                              // @in
    return 0;
}
