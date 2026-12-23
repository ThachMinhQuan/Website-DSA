// E15. Chọn một tập đỉnh của cây, không có hai đỉnh kề nhau, tổng trọng số lớn nhất.
// f1[v] = tốt nhất trong cây con gốc v khi CHỌN v; f0[v] = khi KHÔNG chọn v.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TIEC.INP", "r")) {
        freopen("TIEC.INP", "r", stdin);
        freopen("TIEC.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> w(n + 1);
    for (int v = 1; v <= n; v++) cin >> w[v];
    vector<vector<int>> adj(n + 1);
    for (int k = 0; k < n - 1; k++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // thứ tự BFS từ gốc 1: cha luôn đứng trước con (không đệ quy, tránh tràn ngăn xếp khi cây là đường dài)
    vector<int> order = {1}, par(n + 1, 0);
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (int v : adj[u])
            if (v != par[u]) {
                par[v] = u;
                order.push_back(v);
            }
    }
    // long long: tổng tới 2*10^5 * 10^9
    vector<long long> f0(n + 1, 0), f1(n + 1, 0);
    for (int v = 1; v <= n; v++) f1[v] = w[v];                            // @khoi-tao
    // duyệt ngược thứ tự BFS: mọi con được tính xong trước cha, rồi gửi kết quả lên cha
    for (int i = n - 1; i >= 1; i--) {
        int v = order[i], p = par[v];
        // cha được chọn thì con không được chọn
        f1[p] += f0[v];                                                   // @cha-chon
        // cha không chọn thì con tự do, lấy trường hợp tốt hơn
        f0[p] += max(f0[v], f1[v]);                                       // @cha-bo
    }
    cout << max(f0[1], f1[1]) << '\n';                                    // @in-kq
    return 0;
}
