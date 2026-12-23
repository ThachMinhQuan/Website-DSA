// H18. Chở hàng: chở nhiều nhất có thể nhưng không quá K tấn từ kho 1 tới kho n, tổng cước nhỏ nhất.
// Tuyến u → v chở tối đa c tấn, cước w mỗi tấn. Luồng chi phí nhỏ nhất bằng "đường tăng rẻ nhất":
// mỗi lượt tìm đường rẻ nhất trên đồ thị dư (cạnh ngược có cước −w, nên dùng SPFA/Bellman-Ford),
// đẩy theo đó nhiều nhất có thể (cạnh hẹp nhất, không vượt phần còn thiếu của K).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHOHANG.INP", "r")) {
        freopen("CHOHANG.INP", "r", stdin);
        freopen("CHOHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    long long K;
    cin >> n >> m >> K;
    vector<vector<int>> adj(n + 1);
    vector<int> to;
    vector<long long> cap, cost;
    for (int i = 0; i < m; i++) {
        int u, v;
        long long c, w;
        cin >> u >> v >> c >> w;
        adj[u].push_back(to.size());
        to.push_back(v), cap.push_back(c), cost.push_back(w);
        adj[v].push_back(to.size());
        to.push_back(u), cap.push_back(0), cost.push_back(-w);   // cạnh ngược: trả lại cước
    }
    const long long INF = LLONG_MAX / 4;
    long long flow = 0, total = 0;
    vector<long long> dist(n + 1);
    vector<int> pe(n + 1);
    vector<char> inq(n + 1);
    while (flow < K) {
        fill(dist.begin(), dist.end(), INF);
        fill(pe.begin(), pe.end(), -1);
        dist[1] = 0;                                   // @spfa
        queue<int> q;
        q.push(1);
        inq[1] = 1;
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            inq[u] = 0;
            for (int e : adj[u]) {
                int v = to[e];
                if (cap[e] > 0 && dist[u] + cost[e] < dist[v]) {
                    dist[v] = dist[u] + cost[e];       // @noi
                    pe[v] = e;
                    if (!inq[v]) inq[v] = 1, q.push(v);
                }
            }
        }
        if (dist[n] == INF) break;                     // @het
        long long f = K - flow;
        for (int v = n; v != 1; v = to[pe[v] ^ 1])
            f = min(f, cap[pe[v]]);                    // @nut-chai
        for (int v = n; v != 1; v = to[pe[v] ^ 1]) {
            cap[pe[v]] -= f;                           // @day
            cap[pe[v] ^ 1] += f;
        }
        flow += f;
        total += f * dist[n];
    }
    cout << flow << ' ' << total << '\n';              // @in
    return 0;
}
