// G15. Kéo điện: cây khung nhỏ nhất bằng Kruskal.
// Xét cạnh theo chi phí tăng dần (bằng nhau thì theo thứ tự đầu vào); cạnh nối hai nhóm khác nhau thì chọn.
// DSU (nén đường đi + hợp theo kích thước) cho biết hai đầu cạnh đã cùng nhóm chưa.
#include <bits/stdc++.h>
using namespace std;

vector<int> par, sz;

int findRoot(int x) {
    while (par[x] != x) {
        par[x] = par[par[x]];                          // nén nửa đường: trỏ lên ông
        x = par[x];
    }
    return x;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("KEODIEN.INP", "r")) {
        freopen("KEODIEN.INP", "r", stdin);
        freopen("KEODIEN.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m;
    cin >> n >> m;
    vector<int> eu(m), ev(m), ew(m), order(m);
    for (int i = 0; i < m; i++) cin >> eu[i] >> ev[i] >> ew[i];
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return ew[a] < ew[b]; });   // @sap-xep
    par.resize(n + 1);
    sz.assign(n + 1, 1);
    iota(par.begin(), par.end(), 0);
    long long total = 0;                               // long long: tới 2·10^5 cạnh × 10^9
    int chosen = 0;
    for (int i : order) {
        int a = findRoot(eu[i]), b = findRoot(ev[i]);  // @xet
        if (a == b) continue;                          // @loai
        if (sz[a] < sz[b]) swap(a, b);
        par[b] = a;
        sz[a] += sz[b];
        total += ew[i];                                // @chon
        chosen++;
    }
    if (chosen < n - 1) cout << -1 << '\n';            // @in
    else cout << total << '\n';
    return 0;
}
