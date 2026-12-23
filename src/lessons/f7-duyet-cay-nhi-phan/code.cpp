// F7. Bốn cách duyệt cây nhị phân gốc 1. Một hàm đệ quy cho cả ba thứ tự theo chiều sâu:
// ghi u TRƯỚC khi xuống con trái (trước), GIỮA hai con (giữa), SAU khi xong hai con (sau).
// Theo mức: hàng đợi, lấy nút ra thì đẩy hai con vào. Mỗi cách O(n).
#include <bits/stdc++.h>
using namespace std;

vector<int> L, R, pre, in, post;

void dfs(int u) {
    if (u == 0) return;
    pre.push_back(u);                                         // @truoc
    dfs(L[u]);
    in.push_back(u);                                          // @giua
    dfs(R[u]);
    post.push_back(u);                                        // @sau
}

void print(const vector<int> &v) {
    for (size_t i = 0; i < v.size(); i++) cout << v[i] << (i + 1 < v.size() ? ' ' : '\n');
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DUYETCAY.INP", "r")) {
        freopen("DUYETCAY.INP", "r", stdin);
        freopen("DUYETCAY.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    L.assign(n + 1, 0);
    R.assign(n + 1, 0);
    for (int u = 1; u <= n; u++) cin >> L[u] >> R[u];  // 0 là không có con
    dfs(1);
    vector<int> level;
    queue<int> q;
    q.push(1);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        level.push_back(u);                                   // @muc
        if (L[u]) q.push(L[u]);
        if (R[u]) q.push(R[u]);
    }
    print(pre);                                               // @in-kq
    print(in);
    print(post);
    print(level);
    return 0;
}
