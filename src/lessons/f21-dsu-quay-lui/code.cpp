// F21. Cầu phao: DSU có quay lui (hoàn tác lần nối gần nhất).
// Không nén đường đi (nén sẽ sửa nhiều cha, không hoàn tác rẻ được); thay vào đó gộp theo kích thước để
// cây cao O(log n). Mỗi lần nối chỉ đổi đúng một cha và một kích thước, nên ghi vào ngăn xếp để huỷ được.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CAUPHAO.INP", "r")) {
        freopen("CAUPHAO.INP", "r", stdin);
        freopen("CAUPHAO.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    vector<int> par(n + 1), sz(n + 1, 1);
    iota(par.begin(), par.end(), 0);
    vector<int> hist;  // gốc bị gắn vào gốc khác ở mỗi lần nối; 0 nếu lần nối đó không đổi gì
    while (q--) {
        int t;
        cin >> t;
        if (t == 3) {
            // huỷ lần nối gần nhất chưa bị huỷ
            int v = hist.back();                        // @lay
            hist.pop_back();
            if (v) {
                int u = par[v];
                sz[u] -= sz[v];
                par[v] = v;                             // @hoan-tac
            }
            continue;
        }
        int u, v;
        cin >> u >> v;
        while (par[u] != u) u = par[u];                 // @goc
        while (par[v] != v) v = par[v];
        if (t == 2) {
            cout << (u == v ? "YES" : "NO") << '\n';    // @hoi
            continue;
        }
        if (u == v) {
            hist.push_back(0);                          // @trung
            continue;
        }
        if (sz[u] < sz[v]) swap(u, v);
        par[v] = u;                                     // @noi
        sz[u] += sz[v];
        hist.push_back(v);                              // @ghi
    }
    return 0;
}
