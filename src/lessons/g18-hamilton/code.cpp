// G18. Hành trình tham quan: đường đi Hamilton nhỏ nhất theo thứ tự từ điển, bằng quay lui có nhớ.
// Quay lui thử đỉnh xuất phát và láng giềng theo thứ tự tăng: lời giải tìm thấy đầu tiên là nhỏ nhất.
// Nhớ các trạng thái (tập đã thăm, đỉnh hiện tại) đã thất bại để không thử lại: tối đa 2^n · n trạng thái.
#include <bits/stdc++.h>
using namespace std;

int n, m, full;
vector<vector<int>> nb;      // láng giềng, đã sắp tăng (đánh số từ 0)
vector<vector<char>> dead;   // dead[mask][v] = 1: từ trạng thái này không đi hết được
vector<int> path;

bool dfs(int v, int mask) {
    path.push_back(v);                                 // @vao
    if (mask == full) return true;                     // @du
    for (int w : nb[v]) {
        if (mask >> w & 1) continue;
        if (dead[mask | 1 << w][w]) continue;          // @nho
        if (dfs(w, mask | 1 << w)) return true;
    }
    dead[mask][v] = 1;                                 // @that-bai
    path.pop_back();                                   // @lui
    return false;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("THAMQUAN.INP", "r")) {
        freopen("THAMQUAN.INP", "r", stdin);
        freopen("THAMQUAN.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> m;
    nb.assign(n, {});
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        nb[u - 1].push_back(v - 1);
        nb[v - 1].push_back(u - 1);
    }
    for (auto& a : nb) sort(a.begin(), a.end());
    full = (1 << n) - 1;
    dead.assign(1 << n, vector<char>(n, 0));
    for (int s = 0; s < n; s++) {
        if (dfs(s, 1 << s)) {                          // @goc
            cout << "YES\n";                           // @in
            for (int i = 0; i < n; i++) cout << path[i] + 1 << (i + 1 < n ? ' ' : '\n');
            return 0;
        }
    }
    cout << "NO\n";                                    // @khong
    return 0;
}
