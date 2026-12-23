// G19. Phân tần số: tô màu đồ thị ít màu nhất (sắc số), in cách tô nhỏ nhất theo thứ tự từ điển.
// Bước 1: tô tham lam theo thứ tự 1..n, mỗi đỉnh lấy màu nhỏ nhất chưa bị láng giềng trước dùng -> cận trên ub.
// Bước 2: thử k = 1, 2, ..., ub - 1 bằng quay lui; đỉnh v chỉ được dùng màu <= (màu lớn nhất đã dùng) + 1
//         (đổi tên màu không làm cách tô xấu đi nên không mất lời giải). Không k nào được thì dùng cách tô tham lam.
#include <bits/stdc++.h>
using namespace std;

int n, m, k;
vector<int> adj;    // adj[v]: bit u bật khi u kề v (đánh số từ 0)
vector<int> color;  // màu của từng đỉnh, từ 1
vector<int> used;   // used[c]: tập đỉnh đang mang màu c

bool paint(int v, int top) {
    if (v == n) return true;                           // @xong
    int lim = min(k, top + 1);
    for (int c = 1; c <= lim; c++) {
        if (used[c] & adj[v]) continue;                // @trung
        color[v] = c;                                  // @to
        used[c] |= 1 << v;
        if (paint(v + 1, max(top, c))) return true;
        used[c] ^= 1 << v;                             // @xoa
    }
    return false;                                      // @het
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("PHATSONG.INP", "r")) {
        freopen("PHATSONG.INP", "r", stdin);
        freopen("PHATSONG.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> m;
    adj.assign(n, 0);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u - 1] |= 1 << (v - 1);
        adj[v - 1] |= 1 << (u - 1);
    }
    // Bước 1: tham lam
    vector<int> greedy(n);
    int ub = 0;
    for (int v = 0; v < n; v++) {
        int ban = 0;  // tập màu láng giềng đứng trước đã dùng
        for (int u = 0; u < v; u++)
            if (adj[v] >> u & 1) ban |= 1 << greedy[u];
        int c = 1;
        while (ban >> c & 1) c++;
        greedy[v] = c;                                 // @tham-lam
        ub = max(ub, c);
    }
    // Bước 2: thử ít màu hơn
    color.assign(n, 0);
    for (k = 1; k < ub; k++) {
        used.assign(k + 1, 0);
        if (paint(0, 0)) break;                        // @thu-k
    }
    if (k == ub) color = greedy;                       // @dung-tham-lam
    cout << k << '\n';                                 // @in
    for (int v = 0; v < n; v++) cout << color[v] << (v + 1 < n ? ' ' : '\n');
    return 0;
}
