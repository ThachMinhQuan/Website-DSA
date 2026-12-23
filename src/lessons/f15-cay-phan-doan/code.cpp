// F15. Cây phân đoạn: gán một phần tử, hỏi tổng một đoạn
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> a;      // a[1..n]
vector<long long> t;      // t[node] = tổng đoạn nút quản lý; tổng tới 2*10^14 nên dùng long long

void build(int node, int l, int r) {                              // @build-vao
    if (l == r) {                                                  // @build-la
        t[node] = a[l];                                            // @build-la
        return;
    }
    int mid = (l + r) / 2;                                         // @build-chia
    build(2 * node, l, mid);                                       // @build-chia
    build(2 * node + 1, mid + 1, r);                               // @build-chia
    t[node] = t[2 * node] + t[2 * node + 1];                       // @build-gop
}

void update(int node, int l, int r, int pos, long long val) {      // @up-vao
    if (l == r) {                                                  // @up-la
        t[node] = val;                                             // @up-la
        return;
    }
    int mid = (l + r) / 2;                                         // @up-chia
    if (pos <= mid) update(2 * node, l, mid, pos, val);            // @up-chia
    else update(2 * node + 1, mid + 1, r, pos, val);               // @up-chia
    t[node] = t[2 * node] + t[2 * node + 1];                       // @up-gop
}

long long query(int node, int l, int r, int u, int v) {            // @q-vao
    if (v < l || r < u) return 0;                                  // @q-ngoai
    if (u <= l && r <= v) return t[node];                          // @q-phu-du
    int mid = (l + r) / 2;                                         // @q-chia
    long long left = query(2 * node, l, mid, u, v);                // @q-chia
    long long right = query(2 * node + 1, mid + 1, r, u, v);       // @q-chia
    return left + right;                                           // @q-gop
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOANSUM.INP", "r")) {
        freopen("DOANSUM.INP", "r", stdin);
        freopen("DOANSUM.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> n >> q;
    a.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    t.assign(4 * n, 0);                                            // 4n nút luôn đủ
    build(1, 1, n);                                                // @main-build
    while (q--) {
        int type;
        cin >> type;
        if (type == 1) {
            int i;
            long long v;
            cin >> i >> v;
            update(1, 1, n, i, v);                                 // @main-update
        } else {
            int l, r;
            cin >> l >> r;
            cout << query(1, 1, n, l, r) << '\n';                  // @main-query
        }
    }
    return 0;
}
