// F16. Ruộng bậc thang: cộng x vào cả đoạn [l, r], hỏi tổng đoạn. Cây phân đoạn với lan truyền lười.
// Nút bị phủ trọn bởi đoạn cập nhật: sửa tổng của nút và ghi "nợ" lz[node], không đi xuống.
// Chỉ khi cần đi xuống nút đó (lần cập nhật hay câu hỏi sau) mới trả nợ cho hai con (push).
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> sum, lz;  // tổng tới 5·10^4 · (10^9 + 5·10^4 · 10^4) ≈ 7,5·10^13: long long

// cộng x vào mọi phần tử nút quản lý: tổng tăng x·độ dài, ghi nợ cho các con
void apply(int node, int l, int r, long long x) {
    sum[node] += x * (r - l + 1);
    lz[node] += x;
}

// trả nợ của nút cho hai con trước khi đi xuống
void push(int node, int l, int r) {
    if (lz[node] == 0) return;
    int mid = (l + r) / 2;
    apply(2 * node, l, mid, lz[node]);
    apply(2 * node + 1, mid + 1, r, lz[node]);
    lz[node] = 0;                                               // @day
}

void build(int node, int l, int r, const vector<long long> &a) {
    if (l == r) {
        sum[node] = a[l];
        return;
    }
    int mid = (l + r) / 2;
    build(2 * node, l, mid, a);
    build(2 * node + 1, mid + 1, r, a);
    sum[node] = sum[2 * node] + sum[2 * node + 1];
}

void update(int node, int l, int r, int u, int v, long long x) {
    if (v < l || r < u) return;                                 // @up-ngoai
    if (u <= l && r <= v) return apply(node, l, r, x);          // @up-phu
    push(node, l, r);
    int mid = (l + r) / 2;
    update(2 * node, l, mid, u, v, x);
    update(2 * node + 1, mid + 1, r, u, v, x);
    sum[node] = sum[2 * node] + sum[2 * node + 1];              // @up-gop
}

long long query(int node, int l, int r, int u, int v) {
    if (v < l || r < u) return 0;                               // @q-ngoai
    if (u <= l && r <= v) return sum[node];                     // @q-phu
    push(node, l, r);
    int mid = (l + r) / 2;
    return query(2 * node, l, mid, u, v) + query(2 * node + 1, mid + 1, r, u, v);  // @q-gop
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BACTHANG.INP", "r")) {
        freopen("BACTHANG.INP", "r", stdin);
        freopen("BACTHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> n >> q;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    sum.assign(4 * n, 0);
    lz.assign(4 * n, 0);
    build(1, 1, n, a);                                          // @dung
    while (q--) {
        int t, l, r;
        cin >> t >> l >> r;
        if (t == 1) {
            long long x;
            cin >> x;
            update(1, 1, n, l, r, x);
        } else {
            cout << query(1, 1, n, l, r) << '\n';               // @hoi
        }
    }
    return 0;
}
