// H2. Họ hàng: tìm tổ tiên chung gần nhất (LCA) của hai người trong cây gia phả, bằng nhảy nhị phân.
// up[k][v] = tổ tiên cách v đúng 2^k bậc (gốc nhảy lên chính nó). up[k][v] = up[k-1][ up[k-1][v] ].
// Hỏi (u, v): nâng đỉnh sâu hơn lên cùng độ sâu (tách hiệu độ sâu thành tổng lũy thừa 2),
// rồi nhảy cả hai với bước giảm dần, chỉ nhảy khi hai đích còn khác nhau. Cuối cùng cha của u là LCA.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HOHANG.INP", "r")) {
        freopen("HOHANG.INP", "r", stdin);
        freopen("HOHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    int LOG = 1;
    while ((1 << LOG) < n) LOG++;
    vector<vector<int>> up(LOG, vector<int>(n + 1));
    vector<vector<int>> child(n + 1);
    up[0][1] = 1;                                          // @goc
    for (int v = 2; v <= n; v++) {
        cin >> up[0][v];
        child[up[0][v]].push_back(v);
    }
    // độ sâu theo thứ tự BFS từ gốc
    vector<int> depth(n + 1, 0), order = {1};
    for (int i = 0; i < (int)order.size(); i++)
        for (int c : child[order[i]]) {
            depth[c] = depth[order[i]] + 1;
            order.push_back(c);
        }
    for (int k = 1; k < LOG; k++)
        for (int v = 1; v <= n; v++)
            up[k][v] = up[k - 1][up[k - 1][v]];            // @lap
    while (q--) {
        int u, v;
        cin >> u >> v;
        if (depth[u] < depth[v]) swap(u, v);               // @hoi
        int diff = depth[u] - depth[v];
        for (int k = 0; k < LOG; k++)
            if (diff >> k & 1) u = up[k][u];               // @nang
        if (u != v) {
            for (int k = LOG - 1; k >= 0; k--)
                if (up[k][u] != up[k][v]) {                // @so
                    u = up[k][u];                          // @nhay
                    v = up[k][v];
                }
            u = up[0][u];                                  // @cha
        }
        cout << u << '\n';                                 // @in
    }
    return 0;
}
