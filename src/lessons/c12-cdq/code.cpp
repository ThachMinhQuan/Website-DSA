// C12. Chia để trị CDQ: với mỗi j, đếm số i < j có a[i] ≤ a[j] và b[i] ≤ b[j]. O(n log² n)
// Chia theo chỉ số (thời gian). Cặp (i, j) có i ở nửa trái, j ở nửa phải được xử lý ở bước gộp:
// sắp hai nửa theo a, quét nửa phải, đưa dần các phần tử nửa trái có a ≤ a[j] vào cây Fenwick theo b
// (nửa trái cập nhật), rồi hỏi số phần tử có b ≤ b[j] (nửa phải hỏi).
#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> a, b, ord, tmp;  // ord: chỉ số các phần tử, sau cdq(l, r) đoạn [l, r) được sắp theo a
vector<int> bit, ans;

void add(int p, int v) { for (; p <= n; p += p & -p) bit[p] += v; }
int query(int p) { int s = 0; for (; p > 0; p -= p & -p) s += bit[p]; return s; }

void cdq(int l, int r) {                  // xử lý các phần tử có chỉ số trong [l, r)
    if (r - l <= 1) return;               // @co-so
    int m = (l + r) / 2;
    cdq(l, m);
    cdq(m, r);                            // @chia
    int i = l;
    for (int j = m; j < r; j++) {
        while (i < m && a[ord[i]] <= a[ord[j]]) {
            add(b[ord[i]], 1);            // @cap-nhat
            i++;
        }
        ans[ord[j]] += query(b[ord[j]]);  // @hoi
    }
    for (int k = l; k < i; k++) add(b[ord[k]], -1);  // @xoa
    // trộn hai nửa theo a (bằng nhau thì nửa trái trước) như sắp xếp trộn
    merge(ord.begin() + l, ord.begin() + m, ord.begin() + m, ord.begin() + r, tmp.begin() + l,
          [&](int x, int y) { return a[x] < a[y]; });
    copy(tmp.begin() + l, tmp.begin() + r, ord.begin() + l);  // @tron
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CDQ.INP", "r")) {
        freopen("CDQ.INP", "r", stdin);
        freopen("CDQ.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    a.resize(n), b.resize(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    // nén b về 1..n để làm chỉ số cây Fenwick
    vector<int> vals(b);
    sort(vals.begin(), vals.end());
    for (int i = 0; i < n; i++) b[i] = lower_bound(vals.begin(), vals.end(), b[i]) - vals.begin() + 1;
    ord.resize(n), tmp.resize(n), bit.assign(n + 1, 0), ans.assign(n, 0);
    iota(ord.begin(), ord.end(), 0);
    cdq(0, n);
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? ' ' : '\n');  // @in-kq
    return 0;
}
