// F11. Quần đảo: các tập rời nhau (DSU). Mỗi nhóm đảo là một cây, đại diện là gốc.
// find đi lên gốc rồi nén đường: mọi nút trên đường trỏ thẳng vào gốc. unite nối gốc cây nhỏ vào gốc cây lớn.
// Hai kỹ thuật cùng nhau cho chi phí trung bình gần như O(1) mỗi thao tác.
#include <bits/stdc++.h>
using namespace std;

vector<int> par, sz;

int find(int u) {
    int r = u;
    while (par[r] != r) r = par[r];          // @len-goc
    while (u != r) {
        int nx = par[u];
        par[u] = r;                          // @nen
        u = nx;
    }
    return r;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("QUANDAO.INP", "r")) {
        freopen("QUANDAO.INP", "r", stdin);
        freopen("QUANDAO.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    par.resize(n + 1);
    sz.assign(n + 1, 1);
    iota(par.begin(), par.end(), 0);  // ban đầu mỗi đảo là một nhóm riêng
    int groups = n, biggest = 1;
    while (q--) {
        int t, u, v;
        cin >> t >> u >> v;
        int a = find(u), b = find(v);
        if (t == 1) {
            if (a == b) continue;                // @cung
            if (sz[a] < sz[b]) swap(a, b);       // a là cây lớn hơn
            par[b] = a;                          // @noi
            sz[a] += sz[b];
            groups--;
            biggest = max(biggest, sz[a]);
        } else {
            cout << (a == b ? "YES" : "NO") << '\n';  // @hoi
        }
    }
    cout << groups << ' ' << biggest << '\n';    // @in-kq
    return 0;
}
